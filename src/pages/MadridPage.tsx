import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Crown, Shield } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { EditorialImage } from '../components/media/EditorialImage'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { chapterMap } from '../data/chapters'
import { useSeo } from '../hooks/useSeo'

interface MadridSeason {
  id: string
  label: string
  appearances: number
  goals: number
  league: string
  narrative: string
}

const seasons: MadridSeason[] = [
  {
    id: '2009-10',
    label: '2009—10',
    appearances: 35,
    goals: 33,
    league: 'La Liga',
    narrative: 'A record-breaking arrival season that immediately resets Madrid’s attacking ceiling.',
  },
  {
    id: '2010-11',
    label: '2010—11',
    appearances: 54,
    goals: 53,
    league: 'La Liga · Copa del Rey',
    narrative: 'A 40-goal league campaign and the Copa del Rey final winner against Barcelona.',
  },
  {
    id: '2011-12',
    label: '2011—12',
    appearances: 55,
    goals: 60,
    league: 'La Liga',
    narrative: 'The 100-point league title and a 46-goal Pichichi-winning league season.',
  },
  {
    id: '2012-13',
    label: '2012—13',
    appearances: 55,
    goals: 55,
    league: 'La Liga',
    narrative: 'Perfect symmetry: 55 appearances, 55 goals and a Supercopa de España win.',
  },
  {
    id: '2013-14',
    label: '2013—14',
    appearances: 47,
    goals: 51,
    league: 'La Liga · Copa del Rey',
    narrative: 'La Décima: a Champions League final penalty and 17 goals in Europe’s top competition.',
  },
  {
    id: '2014-15',
    label: '2014—15',
    appearances: 54,
    goals: 61,
    league: 'La Liga',
    narrative: 'A career-high 61 Madrid goals, with 48 in La Liga.',
  },
  {
    id: '2015-16',
    label: '2015—16',
    appearances: 48,
    goals: 51,
    league: 'La Liga',
    narrative: 'The second Champions League of the cycle, decided by Ronaldo’s final penalty in Milan.',
  },
  {
    id: '2016-17',
    label: '2016—17',
    appearances: 46,
    goals: 42,
    league: 'La Liga',
    narrative: 'A domestic and European double, sealed by two goals in the Cardiff final.',
  },
  {
    id: '2017-18',
    label: '2017—18',
    appearances: 44,
    goals: 44,
    league: 'La Liga',
    narrative: 'A third consecutive Champions League title completes the four-in-five-season cycle.',
  },
]

const trophies = [
  { name: 'UEFA Champions League', count: 4, years: ['2013—14', '2015—16', '2016—17', '2017—18'] },
  { name: 'La Liga', count: 2, years: ['2011—12', '2016—17'] },
  { name: 'Copa del Rey', count: 2, years: ['2010—11', '2013—14'] },
  { name: 'Supercopa de España', count: 2, years: ['2012', '2017'] },
  { name: 'UEFA Super Cup', count: 3, years: ['2014', '2016', '2017'] },
  { name: 'FIFA Club World Cup', count: 3, years: ['2014', '2016', '2017'] },
]

export default function MadridPage() {
  const [activeSeason, setActiveSeason] = useState(seasons[0])
  const chapter = chapterMap['real-madrid']

  useSeo({
    title: 'Real Madrid · CR7 — The Legacy',
    description:
      'Cristiano Ronaldo’s Real Madrid era: 450 goals in 438 appearances, four Champions League titles and a season-by-season scoring record.',
    canonicalPath: '/real-madrid',
  })

  return (
    <main className="page-shell light-canvas" id="main-content">
      <ChapterHero chapter={chapter}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <span className="chip">450 goals</span>
          <span className="chip">4 Champions League titles</span>
          <span className="chip">9 seasons</span>
        </div>
      </ChapterHero>

      <section className="section" aria-labelledby="madrid-record">
        <div className="container split split--image-right">
          <Reveal>
            <span className="eyebrow">
              <Crown size={15} aria-hidden="true" /> The Madrid standard
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 4.8vw, 3.4rem)', marginTop: '0.8rem' }} id="madrid-record">
              450 goals became the measure
            </h2>
            <p className="lede" style={{ marginTop: '1.4rem' }}>
              Ronaldo arrived as a world-record signing and left as Real Madrid’s all-time leading scorer. In
              nine seasons, the club converted continental pressure into a modern dynasty.
            </p>
            <div className="stat-grid" style={{ marginTop: '1.7rem' }}>
              <div className="stat-card">
                <strong>450</strong>
                <span>Official goals</span>
                <p>All senior competitions.</p>
              </div>
              <div className="stat-card">
                <strong>438</strong>
                <span>Official appearances</span>
                <p>Nine seasons.</p>
              </div>
              <div className="stat-card" data-accent="true">
                <strong>105</strong>
                <span>Champions League goals</span>
                <p>For Real Madrid.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <EditorialImage
              assetId="real-madrid"
              alt="Cristiano Ronaldo in official Real Madrid competition."
              priority
              ratio="4 / 3"
              objectPosition="50% 20%"
            />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="season-explorer">
        <div className="container">
          <SectionHeading
            eyebrow="Season explorer"
            title="Nine seasons, one relentless curve"
            description="Select any Madrid season to inspect its all-competition output and defining achievement."
            id="season-explorer"
          />
          <div className="season-tabs" role="tablist" aria-label="Select Real Madrid season">
            {seasons.map((season) => (
              <button
                key={season.id}
                type="button"
                role="tab"
                aria-selected={activeSeason.id === season.id}
                aria-controls={`season-${season.id}`}
                onClick={() => setActiveSeason(season)}
                style={{ '--accent': chapter.accent } as CSSProperties}
              >
                {season.label}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSeason.id}
              id={`season-${activeSeason.id}`}
              role="tabpanel"
              className="season-panel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow">{activeSeason.league}</span>
              <h3 style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.3rem)', marginTop: '0.75rem' }}>
                {activeSeason.narrative}
              </h3>
              <div className="stat-row">
                <div className="stat-pill">
                  <strong>{activeSeason.appearances}</strong> appearances
                </div>
                <div className="stat-pill">
                  <strong>{activeSeason.goals}</strong> goals
                </div>
                <div className="stat-pill">
                  <strong>{(activeSeason.goals / activeSeason.appearances).toFixed(2)}</strong> goals per match
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="section" aria-labelledby="madrid-trophies">
        <div className="container">
          <SectionHeading
            eyebrow="White and gold"
            title="The Madrid trophy constellation"
            description="Sixteen major honours, including four Champions League titles and three consecutive European crowns."
            id="madrid-trophies"
          />
          <div className="grid-3">
            {trophies.map((trophy, index) => (
              <Reveal key={trophy.name} delay={index * 0.04}>
                <article className="trophy-card">
                  <div className="trophy-card__top">
                    <span>{trophy.count} titles</span>
                    <span className="card__icon" style={{ width: 38, height: 38, marginBottom: 0 }}>
                      <Shield size={18} aria-hidden="true" />
                    </span>
                  </div>
                  <h3>{trophy.name}</h3>
                  <div className="trophy-card__years">
                    {trophy.years.map((year) => (
                      <span key={year}>{year}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <EditorialImage
              assetId="real-madrid-action"
              alt="Cristiano Ronaldo playing for Real Madrid in the 2017 FIFA Club World Cup."
              className="section"
              ratio="16 / 9"
              objectPosition="50% 24%"
            />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="next-juventus">
        <div className="container card" style={{ display: 'grid', gap: '1.2rem' }}>
          <span className="eyebrow">Next chapter</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.7rem)' }} id="next-juventus">
            Juventus: discipline in black and white
          </h2>
          <p className="lede">
            The next test was Serie A — a league built on control, where Ronaldo answered with 101 goals.
          </p>
          <Link to="/juventus" className="btn btn--gold" style={{ justifySelf: 'start' }}>
            Open Juventus
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
