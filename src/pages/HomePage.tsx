import { lazy, Suspense, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Flame, Medal, Sparkles, Star, Trophy } from 'lucide-react'
import { chapters } from '../data/chapters'
import { EditorialImage } from '../components/media/EditorialImage'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StatCounter } from '../components/ui/StatCounter'
import { SocialGrid } from '../components/social/SocialGrid'
import { CareerTimeline } from '../components/timeline/CareerTimeline'
import { DATA_SNAPSHOT_DATE } from '../data/stats'

const LegacyScene = lazy(() =>
  import('../components/three/LegacyScene').then((module) => ({ default: module.LegacyScene })),
)

const heroNumbers = [
  { value: '988', label: 'Senior goals' },
  { value: '36', label: 'Team trophies' },
  { value: '5', label: 'Ballons d’Or' },
  { value: '234', label: 'Portugal caps' },
]

const pillars = [
  {
    icon: Flame,
    title: 'Mentality',
    body: 'A decade-long habit of decisive goals, competitive anger and public standards that never dipped.',
  },
  {
    icon: Clock,
    title: 'Evolution',
    body: 'Winger to striker to leader. Every chapter changed his body, role and technical priorities.',
  },
  {
    icon: Star,
    title: 'Longevity',
    body: 'Six World Cups and a 988-goal senior total: elite performance sustained across 24 seasons.',
  },
]

const documents = [
  {
    icon: Trophy,
    title: 'Trophy room',
    description: '36 official team honours, organized by club, country, competition and year.',
    route: '/trophy-room',
  },
  {
    icon: Medal,
    title: 'Career numbers',
    description: 'A dated, sourced statistics dashboard with clear methodology and no false totals.',
    route: '/statistics',
  },
  {
    icon: Sparkles,
    title: 'Interactive timeline',
    description: 'From a senior debut against Inter Milan to the 2026 Portugal retirement.',
    route: '/timeline',
  },
]

export default function HomePage() {
  return (
    <main className="page-shell" id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Cristiano Ronaldo · Portugal · 2003—2026</span>
            <h1 className="display-title" id="hero-title">
              The standard <span className="text-outline">is set.</span>
            </h1>
            <p className="lede">
              One career. One number. An unforgettable legacy. This is the interactive record of a football
              life built on discipline, evolution and an obsession with the decisive moment.
            </p>
            <div className="hero-actions">
              <Link to="/portugal" className="btn btn--gold">
                Enter the legacy
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/trophy-room" className="btn btn--ghost">
                Trophy room
              </Link>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="hero-visual three-fallback">
                <span>Preparing the CR7 mark</span>
              </div>
            }
          >
            <LegacyScene />
          </Suspense>
        </div>

        <div className="container">
          <dl className="hero-numbers">
            {heroNumbers.map((number) => (
              <div key={number.label}>
                <dt className="sr-only">{number.label}</dt>
                <dd>
                  <strong>{number.value}</strong>
                  <span>{number.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="introduction">
        <div className="container split split--image-right">
          <Reveal>
            <span className="eyebrow">An authentic record</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4.8vw, 3.4rem)', marginTop: '0.8rem' }} id="introduction">
              No invented moments. No borrowed identity.
            </h2>
            <p className="lede" style={{ marginTop: '1.4rem' }}>
              CR7 — The Legacy is built as a digital football museum. The chapters are separate, the
              statistics are dated and sourced, and every photograph is authentic, attributed and licensed.
            </p>
            <p className="source-note" style={{ marginTop: '1.7rem' }}>
              Current snapshot verified <strong>{DATA_SNAPSHOT_DATE}</strong>. Ronaldo’s senior Portugal
              chapter ended in November 2026 with 234 caps and 146 goals; Al Nassr remains his club chapter.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <EditorialImage
              assetId="real-madrid"
              alt="Cristiano Ronaldo playing for Real Madrid in official club competition."
              priority
              ratio="4 / 3"
              objectPosition="50% 18%"
            />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="career-chapters">
        <div className="container">
          <SectionHeading
            eyebrow="Six chapters"
            title="The career map"
            description="Sporting, Manchester United, Real Madrid, Juventus, Al Nassr and Portugal. Each page has its own design language and historical record."
          />
          <div className="chapter-rail">
            {chapters.map((chapter, index) => (
              <Reveal key={chapter.id} delay={index * 0.04}>
                <Link to={chapter.route} className="chapter-card" style={{ '--accent': chapter.accent } as CSSProperties}>
                  <img
                    src={`/media/${chapter.imageAsset}-640.webp`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="chapter-card__content">
                    <span className="chapter-card__accent" aria-hidden="true" />
                    <span>{chapter.chapterNumber}</span>
                    <h3>{chapter.shortLabel}</h3>
                    <span>{chapter.cardLine}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pillars">
        <div className="container">
          <SectionHeading
            eyebrow="Anatomy of greatness"
            title="What the number seven represents"
            description="Three recurring traits connect a Madeira academy player to the largest scoring record in senior football."
          />
          <div className="grid-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.07}>
                <article className="card">
                  <span className="card__icon">
                    <pillar.icon size={20} aria-hidden="true" />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="archive">
        <div className="container">
          <SectionHeading
            eyebrow="Go deeper"
            title="Explore the archive"
            description="The numbers and honours are not decorative: they are structured, filterable and explained."
          />
          <div className="grid-3">
            {documents.map((document, index) => (
              <Reveal key={document.route} delay={index * 0.07}>
                <Link to={document.route} className="card" style={{ display: 'block' }}>
                  <span className="card__icon">
                    <document.icon size={20} aria-hidden="true" />
                  </span>
                  <h3>{document.title}</h3>
                  <p>{document.description}</p>
                  <span className="link-arrow" style={{ marginTop: '1.2rem' }}>
                    Open
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight section" aria-labelledby="timeline-preview">
        <div className="container">
          <SectionHeading
            eyebrow="Timeline preview"
            title="Milestones without the endless scroll"
            id="timeline-preview"
          />
          <CareerTimeline compact />
        </div>
      </section>

      <section className="section" aria-labelledby="key-numbers">
        <div className="container">
          <SectionHeading
            eyebrow="First impression by facts"
            title="The scale, in numbers"
            id="key-numbers"
          />
          <div className="stat-grid">
            <StatCounter value={988} label="Senior competitive goals" detail="842 club + 146 Portugal." accent />
            <StatCounter value={1350} label="Senior appearances" detail="1,116 club + 234 international." />
            <StatCounter value={140} label="Champions League goals" detail="Record across three clubs." accent />
            <StatCounter value={36} label="Official team trophies" detail="Clubs plus Portugal." />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="social-preview">
        <div className="container">
          <SectionHeading
            eyebrow="Official channels"
            title="Real accounts only"
            description="No follower snapshots and no fan pages. Links use safe external attributes and lead to verified public destinations."
            id="social-preview"
          />
          <SocialGrid />
        </div>
      </section>
    </main>
  )
}
