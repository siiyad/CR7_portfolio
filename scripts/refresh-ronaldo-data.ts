/**
 * Refresh the Ronaldo research review draft.
 *
 * Usage:
 *   npm run data:refresh -- --topics "Al Nassr 2026-27 season,Portugal records"
 *   npm run data:refresh -- --check
 *
 * Writes ONLY to src/data/generated/ronaldo-research-draft.json. It never edits
 * src/data/stats.ts, achievements.ts, timeline.ts or any page. A human must
 * review the draft and move approved facts into the central data layer.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  RESEARCH_TOPIC_LIMIT,
  RESEARCH_TOPIC_LENGTH,
  validateDraft,
} from '../src/lib/ronaldo-research'
import {
  DEFAULT_MODEL,
  isResearchConfigured,
  runRonaldoResearch,
} from '../server/ronaldo-research'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outputPath = resolve(projectRoot, 'src/data/generated/ronaldo-research-draft.json')

function loadLocalEnv(): void {
  for (const file of ['.env.local', '.env']) {
    const path = resolve(projectRoot, file)
    if (!existsSync(path)) continue
    const text = readFileSync(path, 'utf8')
    for (const line of text.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
      if (!match) continue
      const [, key, rawValue] = match
      if (process.env[key]) continue
      process.env[key] = rawValue.replace(/^['"]|['"]$/g, '')
    }
  }
}

interface Arguments {
  topics: string[]
  model?: string
  force: boolean
  check: boolean
  help: boolean
}

function parseArguments(argv: string[]): Arguments {
  const args: Arguments = { topics: [], force: false, check: false, help: false }

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--help' || arg === '-h') args.help = true
    else if (arg === '--force') args.force = true
    else if (arg === '--check') args.check = true
    else if (arg === '--model') args.model = argv[++index]
    else if (arg.startsWith('--model=')) args.model = arg.slice('--model='.length)
    else if (arg === '--topic') {
      const value = argv[++index]
      if (value) args.topics.push(value)
    } else if (arg === '--topics') {
      const value = argv[++index]
      if (value) args.topics.push(...value.split(',').map((item) => item.trim()).filter(Boolean))
    } else if (arg.startsWith('--topics=')) {
      args.topics.push(
        ...arg
          .slice('--topics='.length)
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
      )
    }
  }

  args.topics = Array.from(new Set(args.topics)).slice(0, RESEARCH_TOPIC_LIMIT)
  return args
}

function printHelp(): void {
  console.log(`CR7 research draft refresh

  npm run data:refresh -- [options]

Options:
  --topics "a,b"   Comma-separated review topics (max ${RESEARCH_TOPIC_LIMIT}, ${RESEARCH_TOPIC_LENGTH} chars each)
  --topic "a"      Repeatable single topic
  --model "name"   Override GEMINI_MODEL (default: ${DEFAULT_MODEL})
  --check          Report configuration without calling Gemini
  --force          Replace an existing draft
  --help           Show this help

The output is a review draft only: src/data/generated/ronaldo-research-draft.json
Nothing on the website changes until a human approves a claim in src/data/.
`)
}

async function main(): Promise<void> {
  loadLocalEnv()
  const args = parseArguments(process.argv.slice(2))

  if (args.help) {
    printHelp()
    return
  }

  if (!isResearchConfigured() && !args.check) {
    console.error(
      'Research is disabled: GEMINI_API_KEY is not set. Add it to .env.local (never commit that file).\nThe public site keeps using the verified static snapshot.',
    )
    process.exitCode = 1
    return
  }

  if (args.check) {
    console.log('Research configuration')
    console.log(`  GEMINI_API_KEY: ${isResearchConfigured() ? 'present' : 'missing'}`)
    console.log(`  ADMIN_RESEARCH_TOKEN: ${process.env.ADMIN_RESEARCH_TOKEN ? 'present' : 'missing'}`)
    console.log(`  Model: ${args.model ?? DEFAULT_MODEL}`)
    console.log(`  Draft path: ${outputPath}`)
    console.log(`  Existing draft: ${existsSync(outputPath) ? 'yes' : 'no'}`)
    return
  }

  if (existsSync(outputPath) && !args.force) {
    console.error(
      `A draft already exists at ${outputPath}.\nReview it first, or rerun with --force to replace it. Approved facts belong in src/data, not in generated drafts.`,
    )
    process.exitCode = 1
    return
  }

  console.log(`Requesting grounded research from ${args.model ?? DEFAULT_MODEL}...`)
  const result = await runRonaldoResearch({ topics: args.topics, model: args.model })
  const validation = validateDraft(result.draft)

  if (!validation.ok || !validation.value) {
    console.error('The response was rejected by the local schema validator:')
    for (const error of validation.errors) console.error(`  - ${error}`)
    process.exitCode = 1
    return
  }

  mkdirSync(dirname(outputPath), { recursive: true })
  writeFileSync(outputPath, `${JSON.stringify(validation.value, null, 2)}\n`, 'utf8')

  console.log('')
  console.log(`Draft written: ${outputPath}`)
  console.log(`  Records: ${validation.value.records.length}`)
  console.log(`  Status: all records are pending-review with no verifiedAt date`)
  console.log(`  Model: ${validation.value.model}`)
  if (result.warnings.length) {
    console.log('  Warnings:')
    for (const warning of result.warnings) console.log(`    - ${warning}`)
  }
  console.log('')
  console.log('Review checklist')
  console.log('  1. Open every source URL and confirm the claim and date.')
  console.log('  2. Reject anything that contradicts the established snapshot or merges United’s two spells.')
  console.log('  3. Never convert the November 2026 Portugal retirement into a club retirement.')
  console.log('  4. Edit src/data/*.ts by hand; then update verification dates and rerun the tests.')
  console.log('  5. This draft is not part of the public bundle.')
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : 'Unknown research failure.'
  console.error(`Research failed: ${message}`)
  process.exitCode = 1
})
