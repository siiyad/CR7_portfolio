/**
 * Ronaldo research schema.
 *
 * Shared by the serverless research endpoint, the local refresh script and the
 * unit tests. This module is deliberately pure: it never imports the Gemini SDK
 * and never runs in the browser bundle.
 *
 * Editorial rule: AI can research, but it cannot publish and it cannot mark its
 * own work verified. Every record that leaves the model is normalised to
 * `pending-review` with `verifiedAt: null` until a human edits the central data.
 */

export type ResearchCategory =
  | 'statistic'
  | 'honour'
  | 'appearance'
  | 'transfer'
  | 'retirement'
  | 'milestone'
  | 'other'

export type VerificationStatus = 'pending-review' | 'verified' | 'rejected'

export interface ResearchSource {
  title: string
  url: string
  publisher: string
  publishedAt: string | null
  retrievedAt: string
}

export interface RonaldoResearchRecord {
  id: string
  category: ResearchCategory
  claim: string
  detail: string
  eventDate: string | null
  publishedAt: string | null
  retrievedAt: string
  verifiedAt: string | null
  verificationStatus: VerificationStatus
  sources: ResearchSource[]
  confidence: 'low' | 'medium' | 'high'
  conflictsWithEstablishedData: boolean
  notes: string | null
}

export interface RonaldoResearchDraft {
  schemaVersion: 1
  generatedAt: string
  model: string
  requestedTopics: string[]
  records: RonaldoResearchRecord[]
  disclaimer: string
}

export interface ValidationResult<T> {
  ok: boolean
  value?: T
  errors: string[]
}

export const RESEARCH_RECORD_LIMIT = 20
export const RESEARCH_SOURCE_LIMIT = 5
export const RESEARCH_TOPIC_LIMIT = 6
export const RESEARCH_TOPIC_LENGTH = 120
export const RESEARCH_CLAIM_LENGTH = 280
export const RESEARCH_DETAIL_LENGTH = 1200

export const ESTABLISHED_FACTS = [
  'Career record at the 2026-12-10 snapshot: 988 senior goals in 1,350 appearances; 842 club goals and 146 Portugal goals.',
  'Portugal: 234 caps, 146 goals, retired from international football on 5 November 2026. This is an international retirement only.',
  'Al Nassr is the active club chapter, under contract to June 2027. The club career has not retired.',
  'Official team honours total 36. Individual honours include 5 Ballons d’Or and 4 European Golden Shoes.',
  'Manchester United has two distinct spells: 2003–2009 and 2021–2022. They must never be merged into one era.',
  'The 2025–26 Saudi Pro League title is Al Nassr’s second team honour of the current spell, after the 2023 Arab Club Champions Cup.',
] as const

const CATEGORIES: ResearchCategory[] = [
  'statistic',
  'honour',
  'appearance',
  'transfer',
  'retirement',
  'milestone',
  'other',
]

const CONFIDENCE = ['low', 'medium', 'high'] as const

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function boundedString(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null
  const trimmed = value.replace(/\s+/g, ' ').trim()
  if (!trimmed || trimmed.length > max) return null
  return trimmed
}

function optionalString(value: unknown, max: number): string | null {
  if (value === null || value === undefined || value === '') return null
  if (typeof value !== 'string') return null
  const trimmed = value.replace(/\s+/g, ' ').trim()
  return trimmed ? trimmed.slice(0, max) : null
}

/** Accepts YYYY, YYYY-MM or YYYY-MM-DD. Rejects free-form dates. */
export function isDateLike(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}(-\d{2}(-\d{2})?)?$/.test(value)
}

function dateOrNull(value: unknown): string | null {
  return isDateLike(value) ? value : null
}

/** ISO timestamp, or null when the model supplied anything unparsable. */
function isoTimestampOrNull(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const time = Date.parse(value)
  return Number.isNaN(time) ? null : new Date(time).toISOString()
}

function safeHttpUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
    if (!url.hostname || url.hostname === 'localhost') return null
    return url.toString()
  } catch {
    return null
  }
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .slice(0, 64)
}

/**
 * Normalise one model-proposed record. Returns null when the record has no
 * usable claim or no verifiable source. The model can never set `verified`
 * status or a verification date.
 */
export function normaliseRecord(
  input: unknown,
  index: number,
  now = new Date(),
  preserveTimestamps = false,
): RonaldoResearchRecord | null {
  if (!isObject(input)) return null

  const claim = boundedString(input.claim, RESEARCH_CLAIM_LENGTH)
  if (!claim) return null

  const rawSources = Array.isArray(input.sources) ? input.sources.slice(0, RESEARCH_SOURCE_LIMIT) : []
  const recordRetrievedAt =
    preserveTimestamps && isoTimestampOrNull(input.retrievedAt)
      ? (isoTimestampOrNull(input.retrievedAt) as string)
      : now.toISOString()
  const sources: ResearchSource[] = []

  for (const raw of rawSources) {
    if (!isObject(raw)) continue
    const url = safeHttpUrl(raw.url)
    const title = boundedString(raw.title, 200)
    const publisher = boundedString(raw.publisher, 120)
    if (!url || !title || !publisher) continue
    sources.push({
      title,
      url,
      publisher,
      publishedAt: dateOrNull(raw.publishedAt),
      retrievedAt:
        preserveTimestamps && isoTimestampOrNull(raw.retrievedAt)
          ? (isoTimestampOrNull(raw.retrievedAt) as string)
          : recordRetrievedAt,
    })
  }

  if (sources.length === 0) return null

  const category = CATEGORIES.includes(input.category as ResearchCategory)
    ? (input.category as ResearchCategory)
    : 'other'

  const confidence = CONFIDENCE.includes(input.confidence as (typeof CONFIDENCE)[number])
    ? (input.confidence as (typeof CONFIDENCE)[number])
    : 'low'

  const baseId = slugify(claim) || `record-${index + 1}`

  return {
    id: baseId,
    category,
    claim,
    detail: optionalString(input.detail, RESEARCH_DETAIL_LENGTH) ?? claim,
    eventDate: dateOrNull(input.eventDate),
    publishedAt: dateOrNull(input.publishedAt),
    retrievedAt: recordRetrievedAt,
    verifiedAt: null,
    verificationStatus: 'pending-review',
    sources,
    confidence,
    conflictsWithEstablishedData: input.conflictsWithEstablishedData === true,
    notes: optionalString(input.notes, 600),
  }
}

function extractJson(text: string): unknown {
  const fenced = text.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim()
  try {
    return JSON.parse(fenced)
  } catch {
    const start = fenced.indexOf('{')
    const end = fenced.lastIndexOf('}')
    if (start === -1 || end <= start) return null
    try {
      return JSON.parse(fenced.slice(start, end + 1))
    } catch {
      return null
    }
  }
}

/**
 * Parse the model's raw text into a validated draft. Records that are unusable
 * are dropped item-by-item; a response with no usable records fails the whole
 * draft rather than creating an empty success.
 */
export function parseResearchResponse(
  text: string,
  meta: { model: string; requestedTopics: string[]; generatedAt?: Date },
): ValidationResult<RonaldoResearchDraft> {
  const errors: string[] = []
  const parsed = extractJson(text)

  if (!isObject(parsed)) {
    return { ok: false, errors: ['Model response was not valid JSON.'] }
  }

  const rawRecords = Array.isArray(parsed.records)
    ? parsed.records
    : Array.isArray(parsed)
      ? parsed
      : []

  if (rawRecords.length === 0) {
    return { ok: false, errors: ['Model response contained no research records.'] }
  }

  if (rawRecords.length > RESEARCH_RECORD_LIMIT) {
    errors.push(`Response exceeded the ${RESEARCH_RECORD_LIMIT}-record limit; extras were dropped.`)
  }

  const now = meta.generatedAt ?? new Date()
  const records: RonaldoResearchRecord[] = []
  const seen = new Set<string>()

  rawRecords.slice(0, RESEARCH_RECORD_LIMIT).forEach((raw, index) => {
    const record = normaliseRecord(raw, index, now)
    if (!record) {
      errors.push(`Record ${index + 1} was dropped: missing claim, usable source or bounded fields.`)
      return
    }
    const uniqueId = seen.has(record.id) ? `${record.id}-${index + 1}` : record.id
    seen.add(uniqueId)
    records.push({ ...record, id: uniqueId })
  })

  if (records.length === 0) {
    return { ok: false, errors: [...errors, 'No record passed validation.'] }
  }

  const draft: RonaldoResearchDraft = {
    schemaVersion: 1,
    generatedAt: now.toISOString(),
    model: meta.model,
    requestedTopics: meta.requestedTopics,
    records,
    disclaimer:
      'Automated research draft. Every record is pending human review and must not be published until its sources have been checked against the central data files.',
  }

  return { ok: true, value: draft, errors }
}

/** Validate a stored draft, used before it can be opened for review. */
export function validateDraft(value: unknown): ValidationResult<RonaldoResearchDraft> {
  if (!isObject(value)) return { ok: false, errors: ['Draft is not an object.'] }
  if (value.schemaVersion !== 1) return { ok: false, errors: ['Unsupported schema version.'] }
  if (!Array.isArray(value.records) || value.records.length === 0) {
    return { ok: false, errors: ['Draft has no records.'] }
  }

  const errors: string[] = []
  const records: RonaldoResearchRecord[] = []

  value.records.slice(0, RESEARCH_RECORD_LIMIT).forEach((raw, index) => {
    if (!isObject(raw)) {
      errors.push(`Record ${index + 1} is not an object.`)
      return
    }
    if (!Array.isArray(raw.sources) || raw.sources.length === 0) {
      errors.push(`Record ${index + 1} has no sources.`)
      return
    }
    const normalised = normaliseRecord(raw, index, new Date(), true)
    if (!normalised) {
      errors.push(`Record ${index + 1} failed schema validation.`)
      return
    }
    records.push(normalised)
  })

  if (records.length === 0) return { ok: false, errors: [...errors, 'No valid records.'] }

  return {
    ok: true,
    value: {
      schemaVersion: 1,
      generatedAt: isoTimestampOrNull(value.generatedAt) ?? new Date().toISOString(),
      model: boundedString(value.model, 80) ?? 'unknown',
      requestedTopics: Array.isArray(value.requestedTopics)
        ? value.requestedTopics
            .slice(0, RESEARCH_TOPIC_LIMIT)
            .map((topic) => boundedString(topic, RESEARCH_TOPIC_LENGTH))
            .filter((topic): topic is string => Boolean(topic))
        : [],
      records,
      disclaimer:
        optionalString(value.disclaimer, 500) ??
        'Automated research draft. Pending human review; not approved for publication.',
    },
    errors,
  }
}

/** Bound and de-duplicate topics supplied by an administrator. */
export function normaliseTopics(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  const topics: string[] = []
  for (const raw of value.slice(0, 50)) {
    const topic = boundedString(raw, RESEARCH_TOPIC_LENGTH)
    if (topic && !topics.includes(topic)) topics.push(topic)
    if (topics.length >= RESEARCH_TOPIC_LIMIT) break
  }
  return topics
}
