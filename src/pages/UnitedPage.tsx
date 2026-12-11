import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Repeat, Trophy } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { EditorialImage } from '../components/media/EditorialImage'
import type { MediaAssetId } from '../data/media'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { chapterMap } from '../data/chapters'
import { useSeo } from '../hooks/useSeo'

type EraId = 'first' | 'second'

interface Era {
  id: EraId
  label: string
  years: string
  imageAsset: MediaAssetId
  imageAlt: string
  summary: string
  milestones: Array<{ date: string; title: string; detail: string }>
  stats: Array<{ value: string; label: string; detail: string }>
}

const eras: Record<EraId, Era> = {
  first: {
    id: 'first',
    label: 'First era',
    years: '2003—2009',
    imageAsset: 'united-first',
    imageAlt: 'Cristiano Ronaldo in a Manchester United shirt during the 2008 season.',
    summary:
      'Six seasons of transformation: a skinny Portuguese winger becomes the best player in the world, wins three Premier League titles and delivers United’s third European Cup.',
    milestones: [
      {
        date: '16 Aug 2003',
        title: 'Debut against Bolton',
        detail: 'Ronaldo arrives as an 18-year-old and immediately changes the tempo from the wing.',
      },
      {
        date: 'May 2004',
        title: 'FA Cup winner',
        detail: 'His first major senior honour with United.',
      },
      {
        date: 'May 2007',
        title: 'First Premier League title',
        detail: 'United return to the top of English football with Ronaldo central to the attack.',
      },
      {
        date: '21 May 2008',
        title: 'Champions League in Moscow',
        detail: 'He scores in the final; United beat Chelsea on penalties.',
      },
      {
        date: '2 Dec 2008',
        title: 'Ballon d’Or',
        detail: 'A 42-goal season earns his first Ballon d’Or.',
      },
    ],
    stats: [
      { value: '292', label: 'First-era appearances', detail: 'All senior competitions.' },
      { value: '118', label: 'First-era goals', detail: 'All senior competitions.' },
      { value: '196', label: 'Premier League appearances', detail: '84 Premier League goals.' },
      { value: '9', label: 'Major team trophies', detail: 'Combined across both United spells.' },
    ],
  },
  second: {
    id: 'second',
    label: 'Second era',
    years: '2021—2022',
    imageAsset: 'united-second',
    imageAlt: 'Cristiano Ronaldo returning for Manchester United against Newcastle in September 2021.',
    summary:
      'A historic return home: record-breakers, decisive European nights and 27 goals in one season before the second spell concludes.',
    milestones: [
      {
        date: '27 Aug 2021',
        title: 'Return confirmed',
        detail: 'United complete the transfer from Juventus, bringing Ronaldo back to Old Trafford.',
      },
      {
        date: '11 Sep 2021',
        title: 'Scored on home return',
        detail: 'A debut-goal return against Newcastle marks the second era immediately.',
      },
      {
        date: '2021—22',
        title: '24 goals in 38 matches',
        detail: 'A 38-appearance season across all senior competitions, including decisive Champions League goals.',
      },
      {
        date: '2022—23',
        title: 'Final United chapter',
        detail: 'Three goals in 16 matches conclude his second spell.',
      },
    ],
    stats: [
      { value: '54', label: 'Second-era appearances', detail: 'All senior competitions.' },
      { value: '27', label: 'Second-era goals', detail: 'All senior competitions.' },
      { value: '40', label: 'Premier League appearances', detail: '19 Premier League goals.' },
      { value: '346', label: 'Combined appearances', detail: 'Both United eras.' },
    ],
  },
}

const trophies = [
  { name: 'Premier League', years: ['2006—07', '2007—08', '2008—09'] },
  { name: 'UEFA Champions League', years: ['2007—08'] },
  { name: 'FA Cup', years: ['2003—04'] },
  { name: 'Football League Cup', years: ['2005—06', '2008—09'] },
  { name: 'FA Community Shield', years: ['2007'] },
  { name: 'FIFA Club World Cup', years: ['2008'] },
]

export default function UnitedPage() {
  const [era, setEra] = useState<EraId>('first')
  const activeEra = eras[era]

  useSeo({
    title: 'Manchester United · CR7 — The Legacy',
    description:
      'Both Cristiano Ronaldo Manchester United eras: 346 appearances, 145 goals, three Premier League titles, the 2008 Champions League and his Ballon d’Or.',
    canonicalPath: '/manchester-united',
  })

  return (
    <main className="page-shell" id="main-content">
      <ChapterHero chapter={chapterMap['manchester-united']} />

      <section className="section" aria-labelledby="eras">
        <div className="container">
          <SectionHeading
            eyebrow="Two distinct chapters"
            title="Old Trafford, twice"
            description="The first era built a global icon. The second brought the number seven home. They are presented separately, never merged into a single myth."
            id="eras"
          />

          <div className="season-tabs" role="tablist" aria-label="Select Manchester United era">
            {Object.values(eras).map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={era === item.id}
                aria-controls={`era-panel-${item.id}`}
                onClick={() => setEra(item.id)}
                style={{ '--accent': chapterMap['manchester-united'].accent } as CSSProperties}
              >
                {item.label} · {item.years}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeEra.id}
              id={`era-panel-${activeEra.id}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="season-panel"
            >
              <div className="split split--image-right">
                <div>
                  <span className="eyebrow">{activeEra.label}</span>
                  <h3 style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.4rem)', marginTop: '0.8rem' }}>
                    {activeEra.years}
                  </h3>
                  <p className="lede" style={{ marginTop: '1rem' }}>
                    {activeEra.summary}
                  </p>
                  <div className="stat-row">
                    {activeEra.stats.map((stat) => (
                      <div key={stat.label} className="stat-pill">
                        <strong>{stat.value}</strong> {stat.label}
                      </div>
                    ))}
                  </div>
                  <ul className="milestone-list" style={{ marginTop: '1.5rem' }}>
                    {activeEra.milestones.map((milestone) => (
                      <li key={milestone.title}>
                        <time>{milestone.date}</time>
                        <div>
                          <strong>{milestone.title}</strong>
                          <p>{milestone.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <EditorialImage
                  assetId={activeEra.imageAsset}
                  alt={activeEra.imageAlt}
                  ratio="4 / 3"
                  objectPosition="50% 20%"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="section" aria-labelledby="united-trophies">
        <div className="container">
          <SectionHeading
            eyebrow="Old Trafford honours"
            title="Trophies across both eras"
            description="Nine major team trophies were won with Manchester United. The first era supplied all of them."
            id="united-trophies"
          />
          <div className="grid-3">
            {trophies.map((trophy, index) => (
              <Reveal key={trophy.name} delay={index * 0.04}>
                <article className="trophy-card" style={{ height: '100%' }}>
                  <div className="trophy-card__top">
                    <span>{trophy.years.length > 1 ? `${trophy.years.length} titles` : '1 title'}</span>
                    <span className="card__icon" style={{ width: 38, height: 38, marginBottom: 0 }}>
                      <Trophy size={18} aria-hidden="true" />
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
        </div>
      </section>

      <section className="section" aria-labelledby="next-madrid">
        <div className="container card" style={{ display: 'grid', gap: '1.2rem' }}>
          <span className="eyebrow">
            <Repeat size={15} aria-hidden="true" /> Next chapter
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.7rem)' }} id="next-madrid">
            Real Madrid: the 450-goal galaxy
          </h2>
          <p className="lede">
            In 2009, a world-record transfer moves the story from Manchester to Madrid and begins its most
            relentless scoring cycle.
          </p>
          <Link to="/real-madrid" className="btn btn--gold" style={{ justifySelf: 'start' }}>
            Open Real Madrid
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
