import { CalendarClock, Crown, Target } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { EditorialImage } from '../components/media/EditorialImage'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { chapterMap } from '../data/chapters'
import { useSeo } from '../hooks/useSeo'

const seasons = [
  {
    label: '2022—23',
    appearances: 19,
    goals: 14,
    detail: 'The arrival half-season.',
    accent: 'rgba(240,196,25,0.55)',
  },
  {
    label: '2023—24',
    appearances: 51,
    goals: 50,
    detail: 'A Saudi Pro League record of 35 league goals.',
    accent: 'rgba(240,196,25,0.72)',
  },
  {
    label: '2024—25',
    appearances: 41,
    goals: 35,
    detail: 'A second consecutive league Golden Boot.',
    accent: 'rgba(240,196,25,0.85)',
  },
  {
    label: '2025—26',
    appearances: 37,
    goals: 30,
    detail: 'Al Nassr win the Saudi Pro League title.',
    accent: 'rgba(240,196,25,0.94)',
  },
  {
    label: '2026—27',
    appearances: 17,
    goals: 12,
    detail: 'Current season, verified 10 December 2026.',
    accent: '#f0c419',
  },
]

export default function AlNassrPage() {
  useSeo({
    title: 'Al Nassr · CR7 — The Legacy',
    description:
      'Cristiano Ronaldo’s Al Nassr chapter: 141 goals in 165 appearances, the 2025—26 Saudi Pro League title and a contract to 2027.',
    canonicalPath: '/al-nassr',
  })

  const chapter = chapterMap['al-nassr']
  const largestSeasonGoals = Math.max(...seasons.map((season) => season.goals))

  return (
    <main className="page-shell" id="main-content">
      <ChapterHero chapter={chapter}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <span className="chip">Current club chapter</span>
          <span className="chip">Snapshot: 10 December 2026</span>
          <span className="chip">Contract to 2027</span>
        </div>
      </ChapterHero>

      <section
        className="section"
        aria-labelledby="alnassr-current"
        style={{
          background: 'linear-gradient(180deg, rgba(11,31,69,0.72), rgba(8,10,9,0.92) 62%)',
          borderTop: '1px solid rgba(240,196,25,0.22)',
          borderBottom: '1px solid rgba(240,196,25,0.18)',
        }}
      >
        <div className="container split split--image-right">
          <Reveal>
            <span className="eyebrow">
              <Target size={15} aria-hidden="true" /> Saudi football
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 4.6vw, 3.1rem)', marginTop: '0.8rem' }} id="alnassr-current">
              141 goals and still advancing
            </h2>
            <p className="lede" style={{ marginTop: '1.3rem' }}>
              Ronaldo’s Al Nassr era is the current club chapter. It is deliberately structured for updates:
              season figures live in one data file and every changing number is dated.
            </p>
            <div className="stat-grid" style={{ marginTop: '1.7rem' }}>
              <div className="stat-card" data-accent="true">
                <strong>165</strong>
                <span>Appearances</span>
                <p>All senior club competitions.</p>
              </div>
              <div className="stat-card" data-accent="true">
                <strong>141</strong>
                <span>Goals</span>
                <p>All senior club competitions.</p>
              </div>
              <div className="stat-card">
                <strong>112</strong>
                <span>Saudi Pro League goals</span>
                <p>League matches only.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <EditorialImage
              assetId="al-nassr"
              alt="Cristiano Ronaldo playing for Al Nassr in a 2023 Asian continental competition match."
              ratio="4 / 3"
              objectPosition="50% 24%"
            />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="season-bars">
        <div className="container">
          <SectionHeading
            eyebrow="Season by season"
            title="The Riyadh scoring curve"
            description="The 2026—27 season is a dated snapshot, not a prediction. Update one data file and the whole page follows."
            id="season-bars"
          />
          <ul className="milestone-list">
            {seasons.map((season) => (
              <li key={season.label}>
                <span style={{ fontWeight: 800, color: chapter.accent }}>{season.label}</span>
                <div>
                  <div
                    aria-hidden="true"
                    style={{
                      height: '12px',
                      borderRadius: '999px',
                      background: 'rgba(246,243,236,0.08)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${(season.goals / largestSeasonGoals) * 100}%`,
                        height: '100%',
                        background: season.accent,
                      }}
                    />
                  </div>
                  <small style={{ display: 'block', marginTop: '0.45rem', color: 'var(--muted)' }}>
                    {season.goals} goals in {season.appearances} appearances — {season.detail}
                  </small>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="alnassr-honours">
        <div className="container">
          <SectionHeading
            eyebrow="Verified honours"
            title="What Al Nassr has won with Ronaldo"
            description="Titles, finals and records are separated. Runner-up finishes are not counted as trophies."
            id="alnassr-honours"
          />
          <div className="grid-3">
            <Reveal>
              <article className="trophy-card">
                <div className="trophy-card__top">
                  <span className="trophy-count">1 title</span>
                  <span className="card__icon" style={{ width: 38, height: 38, marginBottom: 0 }}>
                    <Crown size={18} aria-hidden="true" />
                  </span>
                </div>
                <h3>Saudi Pro League</h3>
                <div className="trophy-card__years">
                  <span>2025—26</span>
                </div>
                <p>The club’s league championship in Ronaldo’s fourth full Saudi season.</p>
              </article>
            </Reveal>
            <Reveal delay={0.06}>
              <article className="trophy-card">
                <div className="trophy-card__top">
                  <span className="trophy-count">1 title</span>
                  <span className="card__icon" style={{ width: 38, height: 38, marginBottom: 0 }}>
                    <Crown size={18} aria-hidden="true" />
                  </span>
                </div>
                <h3>Arab Club Champions Cup</h3>
                <div className="trophy-card__years">
                  <span>2023</span>
                </div>
                <p>Two goals in the final against Al Hilal; Al Nassr won 2—1 after extra time.</p>
              </article>
            </Reveal>
            <Reveal delay={0.12}>
              <article className="card">
                <span className="card__icon">
                  <CalendarClock size={20} aria-hidden="true" />
                </span>
                <h3>Contract and future</h3>
                <p>
                  Ronaldo signed an Al Nassr extension in June 2025, keeping the current chapter running
                  through 2027.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
