import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Filter } from 'lucide-react'
import { timelineEvents, type TimelineCategory } from '../../data/timeline'
import { chapterMap, type ChapterId } from '../../data/chapters'

const categories: { id: TimelineCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'clubs', label: 'Clubs' },
  { id: 'portugal', label: 'Portugal' },
  { id: 'awards', label: 'Awards' },
  { id: 'records', label: 'Records' },
]

const chapterOptions: { id: ChapterId | 'all'; label: string }[] = [
  { id: 'all', label: 'All chapters' },
  { id: 'sporting-cp', label: 'Sporting CP' },
  { id: 'manchester-united', label: 'Manchester United' },
  { id: 'real-madrid', label: 'Real Madrid' },
  { id: 'juventus', label: 'Juventus' },
  { id: 'al-nassr', label: 'Al Nassr' },
  { id: 'portugal', label: 'Portugal' },
]

const eraLabel: Record<string, string> = {
  'al-nassr': 'Active club era',
  portugal: 'International era · completed 2026',
}

export function CareerTimeline() {
  const [category, setCategory] = useState<TimelineCategory | 'all'>('all')
  const [chapter, setChapter] = useState<ChapterId | 'all'>('all')
  const trackRef = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 65%', 'end 85%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })

  const visible = useMemo(
    () =>
      timelineEvents.filter(
        (event) =>
          (category === 'all' || event.category === category) &&
          (chapter === 'all' || event.chapter === chapter),
      ),
    [category, chapter],
  )

  return (
    <div className="timeline">
      <div className="timeline__controls">
        <div className="filter-row" role="group" aria-label="Filter timeline by category">
          {categories.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className={`filter-chip ${category === entry.id ? 'is-active' : ''}`}
              aria-pressed={category === entry.id}
              onClick={() => setCategory(entry.id)}
            >
              {entry.label}
            </button>
          ))}
        </div>

        <label className="timeline__select">
          <Filter size={14} aria-hidden="true" />
          <span className="sr-only">Filter timeline by chapter</span>
          <select value={chapter} onChange={(event) => setChapter(event.target.value as ChapterId | 'all')}>
            {chapterOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <p className="timeline__count" aria-live="polite">
          {visible.length} entries
        </p>
      </div>

      <div className="timeline__legend">
        <span className="timeline__legend-item">
          <i className="legend-dot legend-dot--active" aria-hidden="true" /> Active club era
        </span>
        <span className="timeline__legend-item">
          <i className="legend-dot legend-dot--complete" aria-hidden="true" /> Completed international
          era
        </span>
      </div>

      <div className="timeline__track">
        <div className="timeline__rail" aria-hidden="true">
          {!reduced ? <motion.span style={{ scaleY: progress }} /> : <span style={{ transform: 'scaleY(1)' }} />}
        </div>

        <ol ref={trackRef} className="timeline__list">
          {visible.map((event, index) => {
            const eventChapter = event.chapter ? chapterMap[event.chapter] : null
            const label = event.chapter ? eraLabel[event.chapter] : 'Prologue'
            return (
              <li className="timeline__item" key={event.id}>
                <span className="timeline__year">{event.year}</span>
                <span className="timeline__node" aria-hidden="true" />
                <div className="timeline__card">
                  <div className="timeline__meta">
                    <span className="timeline__date">{event.date}</span>
                    <span className="timeline__category">{event.category}</span>
                    {label ? (
                      <span
                        className={`timeline__era ${
                          event.chapter === 'al-nassr' ? 'is-active' : ''
                        }`}
                      >
                        {label}
                      </span>
                    ) : null}
                  </div>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  {eventChapter ? (
                    <Link to={eventChapter.route} className="timeline__link">
                      {eventChapter.fullName} · {eventChapter.years}
                    </Link>
                  ) : null}
                </div>
                <span className="timeline__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </li>
            )
          })}
        </ol>

        {visible.length === 0 ? (
          <p className="timeline__empty">No entries match those filters. Reset one of them to continue.</p>
        ) : null}
      </div>
    </div>
  )
}
