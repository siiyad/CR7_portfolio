import { useMemo, useState } from 'react'
import { Info } from 'lucide-react'
import { careerStats, clubGoals, methodologyNotes, DATA_SNAPSHOT_DATE, type StatsCategory } from '../../data/stats'
import { StatCounter } from '../ui/StatCounter'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const categories: Array<{ id: StatsCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All numbers' },
  { id: 'overview', label: 'Career' },
  { id: 'goals', label: 'Goals' },
  { id: 'international', label: 'Portugal' },
  { id: 'records', label: 'Records' },
  { id: 'honours', label: 'Honours' },
]

export function StatsDashboard() {
  const [category, setCategory] = useState<StatsCategory | 'all'>('all')
  const filtered = useMemo(
    () => (category === 'all' ? careerStats : careerStats.filter((stat) => stat.category === category)),
    [category],
  )
  const largestClubGoals = Math.max(...clubGoals.map((club) => club.goals))

  return (
    <section className="section" id="statistics">
      <div className="container">
        <SectionHeading
          eyebrow="Verified career numbers"
          title="The statistics dashboard"
          description={`Snapshot verified ${DATA_SNAPSHOT_DATE}. Changing totals are stored in one editable data layer, with competition scope stated for every figure.`}
        />

        <div className="filter-bar" role="group" aria-label="Filter statistics">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter-chip"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="stat-grid" aria-live="polite">
          {filtered.map((stat) => (
            <StatCounter
              key={stat.id}
              value={stat.value}
              label={stat.label}
              detail={stat.detail}
              accent={stat.category === 'honours'}
            />
          ))}
        </div>

        <Reveal className="section" style={{ paddingTop: '3rem' }}>
          <div className="grid-2">
            <div>
              <span className="eyebrow">Where the goals came from</span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginTop: '0.8rem' }}>
                Club goals by chapter
              </h2>
              <ul className="milestone-list" style={{ marginTop: '1.5rem' }}>
                {clubGoals.map((club) => (
                  <li key={club.club}>
                    <span style={{ fontWeight: 700 }}>{club.club}</span>
                    <div>
                      <div
                        aria-hidden="true"
                        style={{
                          height: '10px',
                          borderRadius: '999px',
                          background: 'rgba(246,243,236,0.08)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${(club.goals / largestClubGoals) * 100}%`,
                            height: '100%',
                            background: club.accent,
                          }}
                        />
                      </div>
                      <small style={{ display: 'block', marginTop: '0.4rem', color: 'var(--muted)' }}>
                        {club.goals} goals in {club.appearances} appearances
                      </small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="eyebrow">
                <Info size={15} aria-hidden="true" /> Methodology
              </span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginTop: '0.8rem' }}>
                Accuracy before display
              </h2>
              <ul className="milestone-list" style={{ marginTop: '1.5rem' }}>
                {methodologyNotes.map((note) => (
                  <li key={note.title}>
                    <strong>{note.title}</strong>
                    <p>{note.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
