import { describe, expect, it } from 'vitest'
import {
  normaliseRecord,
  normaliseTopics,
  parseResearchResponse,
  validateDraft,
  RESEARCH_TOPIC_LIMIT,
} from './ronaldo-research'

const validRecord = {
  id: 'al-nassr-appearances',
  category: 'appearance',
  claim: 'Cristiano Ronaldo has made 165 senior Al Nassr appearances.',
  detail: 'All senior competitions, snapshot 2026-12-10.',
  eventDate: '2026-12-10',
  publishedAt: '2026-12-10',
  retrievedAt: '2026-12-10T09:00:00.000Z',
  verifiedAt: '2026-12-10T09:30:00.000Z',
  verificationStatus: 'verified',
  sources: [
    {
      title: 'Al Nassr player profile',
      url: 'https://www.alnassr.sa/en/player/cristiano-ronaldo',
      publisher: 'Al Nassr',
      publishedAt: '2026-12-10',
      retrievedAt: '2026-12-10T09:00:00.000Z',
    },
  ],
  confidence: 'high',
  conflictsWithEstablishedData: false,
  notes: null,
}

describe('research record normalisation', () => {
  it('forces AI-proposed verification back to pending review', () => {
    const record = normaliseRecord(validRecord, 0, new Date('2026-12-11T10:00:00.000Z'))
    expect(record).not.toBeNull()
    expect(record?.verificationStatus).toBe('pending-review')
    expect(record?.verifiedAt).toBeNull()
    expect(record?.retrievedAt).toBe('2026-12-11T10:00:00.000Z')
    expect(record?.sources[0].retrievedAt).toBe('2026-12-11T10:00:00.000Z')
  })

  it('drops records without a usable source', () => {
    expect(normaliseRecord({ ...validRecord, sources: [] }, 0)).toBeNull()
    expect(
      normaliseRecord(
        { ...validRecord, sources: [{ ...validRecord.sources[0], url: 'javascript:alert(1)' }] },
        0,
      ),
    ).toBeNull()
  })

  it('drops records with unbounded or missing claims', () => {
    expect(normaliseRecord({ ...validRecord, claim: '' }, 0)).toBeNull()
    expect(normaliseRecord({ ...validRecord, claim: 'x'.repeat(400) }, 0)).toBeNull()
  })

  it('rejects free-form dates rather than guessing', () => {
    const record = normaliseRecord({ ...validRecord, eventDate: 'sometime in 2026' }, 0)
    expect(record?.eventDate).toBeNull()
  })
})

describe('research response parsing', () => {
  it('parses fenced JSON and keeps only validated records', () => {
    const text = `Here is the research.\n\`\`\`json\n${JSON.stringify({
      records: [validRecord, { claim: 'No source claim' }],
    })}\n\`\`\``

    const result = parseResearchResponse(text, {
      model: 'gemini-3.8-flash',
      requestedTopics: ['Al Nassr'],
      generatedAt: new Date('2026-12-11T10:00:00.000Z'),
    })

    expect(result.ok).toBe(true)
    expect(result.value?.records).toHaveLength(1)
    expect(result.value?.records[0].verificationStatus).toBe('pending-review')
    expect(result.value?.records[0].verifiedAt).toBeNull()
    expect(result.errors[0]).toContain('dropped')
  })

  it('fails when no record passes validation', () => {
    const result = parseResearchResponse('{"records":[{"claim":"No sources"}]}', {
      model: 'gemini-3.8-flash',
      requestedTopics: [],
    })
    expect(result.ok).toBe(false)
    expect(result.errors.join(' ')).toMatch(/No record passed validation/)
  })

  it('fails on non-JSON output', () => {
    const result = parseResearchResponse('I could not find anything.', {
      model: 'gemini-3.8-flash',
      requestedTopics: [],
    })
    expect(result.ok).toBe(false)
  })
})

describe('stored draft validation', () => {
  it('preserves retrieval timestamps while clearing verification', () => {
    const result = validateDraft({
      schemaVersion: 1,
      generatedAt: '2026-12-11T10:00:00.000Z',
      model: 'gemini-3.8-flash',
      requestedTopics: ['Al Nassr'],
      records: [validRecord],
      disclaimer: 'Draft',
    })

    expect(result.ok).toBe(true)
    expect(result.value?.records[0].retrievedAt).toBe('2026-12-10T09:00:00.000Z')
    expect(result.value?.records[0].verifiedAt).toBeNull()
    expect(result.value?.records[0].verificationStatus).toBe('pending-review')
  })

  it('rejects an empty draft', () => {
    expect(validateDraft({ schemaVersion: 1, records: [] }).ok).toBe(false)
  })
})

describe('topic bounding', () => {
  it('de-duplicates and caps topics', () => {
    const topics = normaliseTopics([
      'Al Nassr',
      ' Al Nassr ',
      ...Array.from({ length: 10 }, (_, index) => `Topic ${index}`),
    ])
    expect(topics).toHaveLength(RESEARCH_TOPIC_LIMIT)
    expect(topics[0]).toBe('Al Nassr')
    expect(new Set(topics).size).toBe(topics.length)
  })

  it('rejects non-arrays and oversized topics', () => {
    expect(normaliseTopics('Al Nassr')).toEqual([])
    expect(normaliseTopics(['x'.repeat(200)])).toEqual([])
  })
})
