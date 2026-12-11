import { useMemo, useState, type CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { Award, Medal, Trophy } from 'lucide-react'
import {
  allAchievements,
  sumTrophyCount,
  teamAchievements,
  type Achievement,
} from '../../data/achievements'
import { chapters } from '../../data/chapters'

type CategoryFilter = 'all' | 'club' | 'international' | 'individual'

const categoryFilters: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All honours' },
  { id: 'club', label: 'Club trophies' },
  { id: 'international', label: 'Portugal' },
  { id: 'individual', label: 'Individual awards' },
]

function AchievementIcon({ category }: { category: Achievement['category'] }) {
  if (category === 'individual') return <Award size={20} aria-hidden="true" />
  if (category === 'international') return <Medal size={20} aria-hidden="true" />
  return <Trophy size={20} aria-hidden="true" />
}

export function TrophyRoom({ initialCategory = 'all' }: { initialCategory?: CategoryFilter }) {
  const [category, setCategory] = useState<CategoryFilter>(initialCategory)
  const [chapterFilter, setChapterFilter] = useState('')
  const [yearFilter, setYearFilter] = useState('')
  const [competition, setCompetition] = useState('')
  const effectiveChapterFilter = category === 'club' ? chapterFilter : ''


  const yearOptions = useMemo(() => {
    const years = new Set<number>()
    allAchievements.forEach((achievement) => {
      achievement.years.forEach((year) => years.add(Number.parseInt(year.slice(0, 4), 10)))
    })
    return [...years].sort((a, b) => b - a)
  }, [])

  const filtered = useMemo(() => {
    return allAchievements.filter((achievement) => {
      const categoryMatch =
        category === 'all'
          ? true
          : category === 'club'
            ? achievement.category === 'club'
            : category === 'international'
              ? achievement.category === 'international'
              : achievement.category === 'individual'
      const chapterMatch = !effectiveChapterFilter || achievement.chapter === effectiveChapterFilter
      const yearMatch =
        !yearFilter ||
        achievement.years.some((year) => Number.parseInt(year.slice(0, 4), 10) === Number(yearFilter))
      const competitionMatch =
        !competition ||
        `${achievement.name} ${achievement.competition} ${achievement.club}`
          .toLowerCase()
          .includes(competition.toLowerCase().trim())
      return categoryMatch && chapterMatch && yearMatch && competitionMatch
    })
  }, [category, effectiveChapterFilter, yearFilter, competition])

  const teamTrophies = sumTrophyCount(teamAchievements)
  const displayedTrophyCount = sumTrophyCount(filtered.filter((item) => item.category !== 'individual'))

  return (
    <section className="section" id="trophy-room">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Digital trophy museum</span>
          <h2>Trophy room</h2>
          <p>
            {teamTrophies} official team honours, presented alongside grouped individual awards. Every entry
            names its competition and years. Runners-up are excluded.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter achievements">
          {categoryFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className="filter-chip"
              aria-pressed={category === filter.id}
              onClick={() => setCategory(filter.id)}
            >
              {filter.label}
            </button>
          ))}

          <label className="sr-only" htmlFor="trophy-year">
            Filter by year
          </label>
          <select
            id="trophy-year"
            className="select"
            value={yearFilter}
            onChange={(event) => setYearFilter(event.target.value)}
          >
            <option value="">All years</option>
            {yearOptions.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

          {category === 'club' ? (
            <>
              <label className="sr-only" htmlFor="trophy-club">
                Filter by club
              </label>
              <select
                id="trophy-club"
                className="select"
                value={chapterFilter}
                onChange={(event) => setChapterFilter(event.target.value)}
              >
                <option value="">All clubs</option>
                {chapters
                  .filter((chapter) => chapter.id !== 'portugal')
                  .map((chapter) => (
                    <option key={chapter.id} value={chapter.id}>
                      {chapter.shortLabel}
                    </option>
                  ))}
              </select>
            </>
          ) : null}

          <label className="sr-only" htmlFor="trophy-competition">
            Search competition
          </label>
          <input
            id="trophy-competition"
            className="select"
            type="search"
            placeholder="Competition or club"
            value={competition}
            onChange={(event) => setCompetition(event.target.value)}
            style={{ minWidth: '190px' }}
          />
        </div>

        <p className="source-note" aria-live="polite">
          Showing <strong>{filtered.length}</strong> entries —{' '}
          <strong>{displayedTrophyCount}</strong> official team trophies. Individual awards are grouped by
          award family and do not add to the team total.
        </p>

        <div className="trophy-grid" style={{ marginTop: '1.5rem' }}>
          {filtered.map((achievement) => (
            <motion.article
              key={achievement.id}
              className="trophy-card"
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                style={{ '--accent': achievement.category === 'individual' ? '#d8b04a' : '#f6f3ec' } as CSSProperties}
              >
                <div className="trophy-card__top">
                  <span className="trophy-count">
                    {achievement.count} {achievement.count === 1 ? 'time' : 'times'}
                  </span>
                  <span className="card__icon" style={{ marginBottom: 0, width: 38, height: 38 }}>
                    <AchievementIcon category={achievement.category} />
                  </span>
                </div>
                <h3>{achievement.name}</h3>
                <p style={{ marginTop: '0.45rem', fontSize: '0.78rem' }}>
                  {achievement.club} · {achievement.category === 'individual' ? 'Individual honour' : achievement.category}
                </p>
                <div className="trophy-card__years">
                  {achievement.years.map((year) => (
                    <span key={year}>{year}</span>
                  ))}
                </div>
                <p>{achievement.description}</p>
              </motion.article>
            ))}
        </div>

        {filtered.length === 0 ? (
          <p className="source-note">No honours match this filter combination.</p>
        ) : null}
      </div>
    </section>
  )
}
