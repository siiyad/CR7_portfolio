import { useMemo, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import {
  careerStats,
  clubGoals,
  methodologyNotes,
  type StatsCategory,
} from '../../data/stats'
import { FreshnessStamp } from '../ui/FreshnessStamp'

const categories: { id: StatsCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All metrics' },
  { id: 'overview', label: 'Overview' },
  { id: 'goals', label: 'Goals' },
  { id: 'international', label: 'Portugal' },
  { id: 'records', label: 'Records' },
  { id: 'honours', label: 'Honours' },
]

const headlineIds = ['total-goals', 'total-appearances', 'team-trophies', 'ballon-dor']

export function StatsDashboard() {
  const [category, setCategory] = useState<StatsCategory | 'all'>('all')

  const visible = useMemo(
    () => (category === 'all' ? careerStats : careerStats.filter((stat) => stat.category === category)),
    [category],
  )

  const headline = headlineIds
    .map((id) => careerStats.find((stat) => stat.id === id))
    .filter((stat): stat is (typeof careerStats)[number] => Boolean(stat))

  const maxGoals = Math.max(...clubGoals.map((club) => club.goals))

  return (
    <div className="stats-dashboard">
      <FreshnessStamp />

      <dl className="stats-headline">
        {headline.map((stat) => (
          <div key={stat.id}>
            <dd>{stat.value.toLocaleString('en-GB')}</dd>
            <dt>{stat.label}</dt>
            <dd className="stats-headline__detail">{stat.detail}</dd>
          </div>
        ))}
      </dl>

      <div className="stats-clubs">
        <div className="stats-clubs__head">
          <h2>Goals by club</h2>
          <p>Official first-team club competitions. Sporting CP B is excluded.</p>
        </div>
        <ul className="club-bars">
          {clubGoals.map((club) => (
            <li key={club.club} style={{ '--club-accent': club.accent } as CSSProperties}>
              <div className="club-bars__top">
                <span className="club-bars__name">{club.club}</span>
                <span className="club-bars__numbers">
                  {club.goals} goals <span>/ {club.appearances} apps</span>
                </span>
              </div>
              <div className="club-bars__track" aria-hidden="true">
                <span style={{ width: `${(club.goals / maxGoals) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="stats-metrics">
        <div className="stats-metrics__head">
          <div>
            <span className="eyebrow">The verified table</span>
            <h2>Definitions, not decoration.</h2>
          </div>
          <p>
            Each figure stores what it includes, what it excludes and where it was verified. The
            filter changes the view, never the numbers.
          </p>
        </div>

        <div className="filter-row" role="group" aria-label="Filter statistics">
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

        <div className="stat-table" role="table" aria-label="Verified career statistics">
          <div className="stat-table__row stat-table__row--head" role="row">
            <span role="columnheader">Metric</span>
            <span role="columnheader">Value</span>
            <span role="columnheader">Definition and scope</span>
            <span role="columnheader">Source</span>
          </div>
          {visible.map((stat) => (
            <div className="stat-table__row" role="row" key={stat.id}>
              <span role="cell" className="stat-table__label">
                {stat.label}
              </span>
              <span role="cell" className="stat-table__value">
                {stat.value.toLocaleString('en-GB')}
                {stat.suffix ?? ''}
              </span>
              <span role="cell" className="stat-table__detail">
                {stat.detail}
                <small>Included: {stat.included}</small>
              </span>
              <span role="cell" className="stat-table__source">
                <a href={stat.sourceUrl} target="_blank" rel="noreferrer noopener external">
                  {stat.source} <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <small>Verified {stat.verifiedAt}</small>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="methodology">
        <div className="methodology__head">
          <span className="eyebrow">Methodology</span>
          <h2>What this page refuses to do.</h2>
          <p>
            A precise football record is a set of decisions. These are the decisions behind this one.
          </p>
        </div>
        <div className="methodology__grid">
          {methodologyNotes.map((note) => (
            <article key={note.title}>
              <Check size={16} aria-hidden="true" />
              <h3>{note.title}</h3>
              <p>{note.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
