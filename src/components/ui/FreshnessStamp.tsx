import { DATA_SNAPSHOT_DATE } from '../../data/stats'

const formatted = new Date(`${DATA_SNAPSHOT_DATE}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

interface FreshnessStampProps {
  context?: string
  className?: string
}

/**
 * Honest freshness label. It reads the verification date from the data layer —
 * never from the current clock — so a cached build cannot claim to be "live".
 */
export function FreshnessStamp({ context = 'Career statistics', className }: FreshnessStampProps) {
  return (
    <p className={`freshness ${className ?? ''}`}>
      <span className="status-dot" aria-hidden="true" />
      <span>
        {context} last verified:{' '}
        <time dateTime={DATA_SNAPSHOT_DATE}>{formatted}</time>
      </span>
    </p>
  )
}
