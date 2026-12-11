import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { ArrowRight, Compass, Layers } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { EditorialImage } from '../components/media/EditorialImage'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { chapterMap } from '../data/chapters'
import { useSeo } from '../hooks/useSeo'

const seasons = [
  {
    label: '2018—19',
    appearances: 43,
    goals: 28,
    detail: 'Serie A title in his first Italian season.',
  },
  {
    label: '2019—20',
    appearances: 46,
    goals: 37,
    detail: 'Second Serie A title and a Juventus-era career high.',
  },
  {
    label: '2020—21',
    appearances: 44,
    goals: 36,
    detail: 'Coppa Italia, Supercoppa and the Serie A scoring title.',
  },
  {
    label: '2021—22',
    appearances: 1,
    goals: 0,
    detail: 'A single appearance before the return to Manchester United.',
  },
]

const records = [
  {
    title: '101 Juventus goals',
    detail: 'Across 134 official appearances, including Serie A, Coppa Italia and Champions League.',
  },
  {
    title: 'Fastest to ten Juventus goals',
    detail: 'Reached in 16 official appearances after arriving in Turin.',
  },
  {
    title: 'Serie A top scorer',
    detail: '29 goals in 2020—21, finishing as Italy’s leading league scorer.',
  },
  {
    title: 'Five domestic trophies',
    detail: 'Two Serie A titles, one Coppa Italia and two Supercoppa Italiana wins.',
  },
]

export default function JuventusPage() {
  useSeo({
    title: 'Juventus · CR7 — The Legacy',
    description:
      'Cristiano Ronaldo’s Juventus chapter: 101 goals in 134 appearances, two Serie A titles, the Coppa Italia and Italian individual records.',
    canonicalPath: '/juventus',
  })

  return (
    <main className="page-shell minimal-dark" id="main-content">
      <ChapterHero chapter={chapterMap.juventus} />

      <section className="section" aria-labelledby="juventus-record">
        <div className="container split split--image-right">
          <Reveal>
            <span className="eyebrow">
              <Compass size={15} aria-hidden="true" /> Serie A challenge
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 4.6vw, 3.1rem)', marginTop: '0.8rem' }} id="juventus-record">
              A new league, same conclusion
            </h2>
            <p className="lede" style={{ marginTop: '1.3rem' }}>
              Juventus demanded positional control and a smaller margin for error. Ronaldo adapted by moving
              into the penalty area and winning domestic honours with clinical consistency.
            </p>
            <div className="jersey-strip" style={{ marginTop: '1.8rem' }}>
              <div
                className="jersey"
                style={{ '--swatch': '#f6f3ec', '--swatch-ink': '#040404' } as CSSProperties}
              >
                2018—21 Home
                <small>Black & white</small>
              </div>
              <div
                className="jersey"
                style={{ '--swatch': '#040404', '--swatch-ink': '#f6f3ec' } as CSSProperties}
              >
                2018—21 Away
                <small>Dark Juventus identity</small>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <EditorialImage
              assetId="juventus"
              alt="Cristiano Ronaldo in a Juventus shirt during the 2019—20 season."
              ratio="4 / 5"
              objectPosition="50% 12%"
            />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="juventus-seasons">
        <div className="container">
          <SectionHeading
            eyebrow="Season record"
            title="Four years, 101 goals"
            description="The all-competition totals show why Turin was a chapter of precision rather than noise."
            id="juventus-seasons"
          />
          <div className="grid-2">
            {seasons.map((season, index) => (
              <Reveal key={season.label} delay={index * 0.05}>
                <article className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                    <h3>{season.label}</h3>
                    <span className="trophy-count">
                      {season.goals} goals / {season.appearances} apps
                    </span>
                  </div>
                  <p style={{ marginTop: '0.75rem' }}>{season.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="juventus-records">
        <div className="container">
          <SectionHeading
            eyebrow="Turin records"
            title="What Juventus proved"
            description="The Italian chapter did not need spectacle. It needed output, adaptation and trophies."
            id="juventus-records"
          />
          <div className="grid-2">
            {records.map((record, index) => (
              <Reveal key={record.title} delay={index * 0.05}>
                <article className="card">
                  <span className="card__icon">
                    <Layers size={20} aria-hidden="true" />
                  </span>
                  <h3>{record.title}</h3>
                  <p>{record.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="next-alnassr">
        <div className="container card" style={{ display: 'grid', gap: '1.2rem' }}>
          <span className="eyebrow">Next chapter</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.7rem)' }} id="next-alnassr">
            Al Nassr: the current chapter
          </h2>
          <p className="lede">
            After Old Trafford, Riyadh became the next stage for records, leadership and a league title.
          </p>
          <Link to="/al-nassr" className="btn btn--gold" style={{ justifySelf: 'start' }}>
            Open Al Nassr
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
