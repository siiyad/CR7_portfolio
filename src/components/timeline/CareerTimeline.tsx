import { useMemo, useState } from 'react'
import { Reveal } from '../ui/Reveal'
import { timelineCategories, timelineEvents, type TimelineCategory } from '../../data/timeline'

export function CareerTimeline({ compact = false }: { compact?: boolean }) {
  const [category, setCategory] = useState<TimelineCategory | 'all'>('all')
  const [activeYear, setActiveYear] = useState<number | null>(2026)
  const [showAll, setShowAll] = useState(false)

  const filtered = useMemo(
    () =>
      timelineEvents
        .filter((event) => category === 'all' || event.category === category)
        .sort((a, b) => b.year - a.year || b.date.localeCompare(a.date)),
    [category],
  )

  const years = useMemo(() => {
    const unique = [...new Set(filtered.map((event) => event.year))].sort((a, b) => b - a)
    return unique
  }, [filtered])

  const selectedYear = activeYear && years.includes(activeYear) ? activeYear : years[0] ?? null
  const visibleEvents = showAll ? filtered : filtered.filter((event) => event.year === selectedYear)

  return (
    <section className="section" id="timeline" style={{ paddingTop: compact ? '3.5rem' : undefined }}>
      <div className="container">
        {!compact ? (
          <div className="section-heading">
            <span className="eyebrow">Interactive archive</span>
            <h2>Career timeline</h2>
            <p>
              Twenty-eight verified moments from Lisbon to Riyadh and from the 2004 European final to the
              November 2026 Portugal retirement.
            </p>
          </div>
        ) : null}

        <div className="filter-bar" role="group" aria-label="Filter timeline">
          {timelineCategories.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter-chip"
              aria-pressed={category === item.id}
              onClick={() => {
                setCategory(item.id)
                setShowAll(false)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="timeline-layout">
          <div className="timeline-years" role="group" aria-label="Select a year">
            {years.map((year) => {
              const count = filtered.filter((event) => event.year === year).length
              return (
                <button
                  key={year}
                  type="button"
                  aria-current={selectedYear === year}
                  onClick={() => {
                    setActiveYear(year)
                    setShowAll(false)
                  }}
                >
                  {year}
                  <em>{count}</em>
                </button>
              )
            })}
          </div>

          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', alignItems: 'center', marginBottom: '1.2rem' }}>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                {showAll
                  ? `Showing all ${visibleEvents.length} events in this category`
                  : `${visibleEvents.length} event${visibleEvents.length === 1 ? '' : 's'} in ${selectedYear}`}
              </p>
              <button type="button" className="filter-chip" aria-pressed={showAll} onClick={() => setShowAll((value) => !value)}>
                {showAll ? 'Return to year view' : 'Show all in category'}
              </button>
            </div>

            <div className="timeline-events">
              {visibleEvents.map((event, index) => (
                <Reveal key={event.id} delay={index * 0.035}>
                  <article className="timeline-card">
                    <header>
                      <h3>{event.title}</h3>
                      <time dateTime={event.date}>{event.date}</time>
                    </header>
                    <p>{event.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
