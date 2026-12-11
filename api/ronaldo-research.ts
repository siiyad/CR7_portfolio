import { createHash, timingSafeEqual } from 'node:crypto'
import type { VercelRequest, VercelResponse } from '@vercel/node'
import {
  isResearchConfigured,
  ResearchError,
  runRonaldoResearch,
  DEFAULT_MODEL,
} from '../server/ronaldo-research'
import {
  normaliseTopics,
  RESEARCH_TOPIC_LENGTH,
  RESEARCH_TOPIC_LIMIT,
} from '../src/lib/ronaldo-research'

/**
 * Admin-only research endpoint.
 *
 * Security posture:
 * - POST only, bearer token compared in constant time.
 * - Key stays server-side. No key, prompt or upstream body is ever returned.
 * - Per-instance rate limit and a short-lived cache.
 * - Small request surface with bounded topics.
 * - The endpoint writes nothing. It returns a review draft only.
 *
 * This is deliberately not a public API. If ADMIN_RESEARCH_TOKEN is absent the
 * endpoint reports disabled, and the public site never calls it.
 */

const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT = 5
const CACHE_TTL_MS = 15 * 60 * 1000
const CACHE_LIMIT = 30
const MAX_BODY_BYTES = 4_096

interface CacheEntry {
  expiresAt: number
  payload: Record<string, unknown>
}

const cache = new Map<string, CacheEntry>()
const rate = new Map<string, { count: number; resetAt: number }>()

function clientIp(request: VercelRequest): string {
  const forwarded = request.headers['x-forwarded-for']
  if (typeof forwarded === 'string') return forwarded.split(',')[0]?.trim() || 'unknown'
  if (Array.isArray(forwarded)) return forwarded[0] || 'unknown'
  return request.socket?.remoteAddress || 'unknown'
}

function prune(): void {
  const now = Date.now()
  for (const [key, entry] of cache) if (entry.expiresAt <= now) cache.delete(key)
  for (const [key, entry] of rate) if (entry.resetAt <= now) rate.delete(key)
}

function hitRateLimit(ip: string): boolean {
  prune()
  const now = Date.now()
  const entry = rate.get(ip)
  if (!entry || entry.resetAt <= now) {
    rate.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > RATE_LIMIT
}

function tokenMatches(provided: string, expected: string): boolean {
  const a = createHash('sha256').update(provided).digest()
  const b = createHash('sha256').update(expected).digest()
  return timingSafeEqual(a, b)
}

function bearer(request: VercelRequest): string {
  const header = request.headers.authorization
  if (typeof header !== 'string' || !header.startsWith('Bearer ')) return ''
  return header.slice(7).trim()
}

function sendError(
  response: VercelResponse,
  status: number,
  code: string,
  message: string,
  extra?: Record<string, unknown>,
): void {
  response.setHeader('Cache-Control', 'no-store')
  response.status(status).json({ error: { code, message }, ...extra })
}

export default async function handler(request: VercelRequest, response: VercelResponse) {
  response.setHeader('Cache-Control', 'no-store')
  response.setHeader('X-Content-Type-Options', 'nosniff')
  response.setHeader('Referrer-Policy', 'no-referrer')

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    sendError(response, 405, 'method-not-allowed', 'Use POST with an administrator bearer token.')
    return
  }

  const configuredToken = process.env.ADMIN_RESEARCH_TOKEN?.trim()
  if (!configuredToken) {
    sendError(
      response,
      503,
      'disabled',
      'The research endpoint is disabled because no administrator token is configured. The public site is unaffected.',
    )
    return
  }

  const provided = bearer(request)
  if (!provided || !tokenMatches(provided, configuredToken)) {
    sendError(response, 401, 'unauthorised', 'A valid administrator bearer token is required.')
    return
  }

  if (!isResearchConfigured()) {
    sendError(
      response,
      503,
      'disabled',
      'Research is configured for review but GEMINI_API_KEY is missing. The verified static snapshot remains the public source.',
    )
    return
  }

  if (hitRateLimit(clientIp(request))) {
    response.setHeader('Retry-After', String(Math.ceil(RATE_WINDOW_MS / 1000)))
    sendError(response, 429, 'rate-limited', 'Too many research requests. Try again later.')
    return
  }

  let body: unknown
  try {
    body = typeof request.body === 'string' ? JSON.parse(request.body) : request.body
  } catch {
    sendError(response, 400, 'invalid-body', 'Request body must be valid JSON.')
    return
  }

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    sendError(response, 400, 'invalid-body', 'Request body must be a JSON object.')
    return
  }

  const serialised = JSON.stringify(body)
  if (Buffer.byteLength(serialised, 'utf8') > MAX_BODY_BYTES) {
    sendError(response, 413, 'body-too-large', 'Request body exceeds the 4 KB limit.')
    return
  }

  const rawTopics = (body as { topics?: unknown }).topics
  const topics = normaliseTopics(rawTopics)
  if (rawTopics !== undefined && topics.length === 0) {
    sendError(
      response,
      400,
      'invalid-topics',
      `Provide up to ${RESEARCH_TOPIC_LIMIT} topic strings, each under ${RESEARCH_TOPIC_LENGTH} characters.`,
    )
    return
  }

  const requestedModel = (body as { model?: unknown }).model
  const model =
    typeof requestedModel === 'string' && /^[a-z0-9.-]{3,60}$/i.test(requestedModel)
      ? requestedModel
      : DEFAULT_MODEL

  const cacheKey = createHash('sha256').update(JSON.stringify({ topics, model })).digest('hex')
  const cached = cache.get(cacheKey)
  if (cached && cached.expiresAt > Date.now()) {
    response.status(200).json({ ...cached.payload, meta: { ...(cached.payload.meta as object), cached: true } })
    return
  }

  try {
    const result = await runRonaldoResearch({ topics, model })
    const payload = {
      draft: result.draft,
      meta: {
        cached: false,
        model,
        generatedAt: result.draft.generatedAt,
        recordCount: result.draft.records.length,
        groundingSources: result.groundingSources,
        warnings: result.warnings,
        reviewRequired: true,
        publishable: false,
        note: 'This draft is not published. Review every source before editing src/data.',
      },
    }

    prune()
    if (cache.size >= CACHE_LIMIT) {
      const oldest = cache.keys().next().value
      if (oldest) cache.delete(oldest)
    }
    cache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, payload })

    response.status(200).json(payload)
  } catch (error) {
    if (error instanceof ResearchError) {
      const status = error.code === 'rate-limited' ? 429 : error.status
      sendError(response, status, error.code, error.message)
      return
    }
    sendError(
      response,
      502,
      'upstream',
      'The research provider is temporarily unavailable. The verified static snapshot is unaffected.',
    )
  }
}
