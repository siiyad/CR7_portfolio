import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { individualAchievements, teamAchievements, type Achievement } from '../../data/achievements'
import { chapterMap, type ChapterId } from '../../data/chapters'

type FilterId = 'all' | ChapterId | 'individual'

const filters: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All honours' },
  { id: 'sporting-cp', label: 'Sporting CP' },
  { id: 'manchester-united', label: 'Manchester United' },
  { id: 'real-madrid', label: 'Real Madrid' },
  { id: 'juventus', label: 'Juventus' },
  { id: 'al-nassr', label: 'Al Nassr' },
  { id: 'portugal', label: 'Portugal' },
  { id: 'individual', label: 'Individual awards' },
]

const clubLabel: Record<ChapterId, string> = {
  'sporting-cp': 'Sporting CP',
  'manchester-united': 'Manchester United',
  'real-madrid': 'Real Madrid',
  juventus: 'Juventus',
  'al-nassr': 'Al Nassr',
  portugal: 'Portugal',
}

function countFor(filter: FilterId): number {
  if (filter === 'all') return teamAchievements.length + individualAchievements.length
  if (filter === 'individual') return individualAchievements.length
  return teamAchievements.filter((item) => item.chapter === filter).length
}

function TrophyCard({ item }: { item: Achievement }) {
  const chapter = item.chapter ? chapterMap[item.chapter] : null
  const isIndividual = item.category === 'individual'
  return (
    <article className={`trophy-card ${isIndividual ? 'trophy-card--individual' : ''}`}>
      <div className="trophy-card__top">
        <span className="trophy-card__count">×{item.count}</span>
        <span className="trophy-card__type">
          {isIndividual ? 'Individual' : item.category === 'international' ? 'International' : 'Club'}
        </span>
      </div>
      <h3>{item.name}</h3>
      <p className="trophy-card__competition">{item.competition}</p>
      <p className="trophy-card__years">{item.years.join(' · ')}</p>
      <p className="trophy-card__desc">{item.description}</p>
      <div className="trophy-card__foot">
        <span>{item.chapter ? clubLabel[item.chapter] : 'Individual award'}</span>
        {chapter ? (
          <Link to={chapter.route}>
            Chapter <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
        ) : (
          <Link to="/statistics">
            Record <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  )
}

export function TrophyRoom() {
  const [filter, setFilter] = useState<FilterId>('all')

  const visible = useMemo(() => {
    if (filter === 'all') return [...teamAchievements, ...individualAchievements]
    if (filter === 'individual') return individualAchievements
    return teamAchievements.filter((item) => item.chapter === filter)
  }, [filter])

  return (
    <div className="trophy-room">
      <h2 className="sr-only">The honours ledger</h2>
      <div className="trophy-room__toolbar">
        <div className="filter-row" role="group" aria-label="Filter trophies">
          {filters.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className={`filter-chip ${filter === entry.id ? 'is-active' : ''}`}
              aria-pressed={filter === entry.id}
              onClick={() => setFilter(entry.id)}
            >
              {entry.label}
              <span>{countFor(entry.id)}</span>
            </button>
          ))}
        </div>
        <p className="trophy-room__count" aria-live="polite">
          Showing <strong>{visible.length}</strong> {visible.length === 1 ? 'entry' : 'entries'}
        </p>
      </div>

      {filter === 'manchester-united' ? (
        <p className="trophy-room__note">
          Second spell, 2021—2022: no team trophies. Nothing from that spell is counted or
          back-dated into the first era.
        </p>
      ) : null}
      {filter === 'al-nassr' ? (
        <p className="trophy-room__note">
          Active chapter. Includes the 2025—26 Saudi Pro League title and the 2023 Arab Club
          Champions Cup.
        </p>
      ) : null}

      <div className="trophy-grid">
        {visible.map((item) => (
          <TrophyCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
