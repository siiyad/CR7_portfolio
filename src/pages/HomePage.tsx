import { lazy, Suspense, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Film, Play } from 'lucide-react'
import { MaskedLine, Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { EditorialImage } from '../components/media/EditorialImage'
import { VideoPlayer } from '../components/media/VideoPlayer'
import { FreshnessStamp } from '../components/ui/FreshnessStamp'
import { chronologicalChapters as chronology } from '../data/chapters'
import { prologue, prologueBeats } from '../data/prologue'
import { careerStats } from '../data/stats'
import { atmosphereFilm } from '../data/videos'
import { timelineEvents } from '../data/timeline'
import { getMediaAsset } from '../data/media'
import { useSeo } from '../hooks/useSeo'
import { siteConfig } from '../config/site'

const LegacyScene = lazy(() =>
  import('../components/three/LegacyScene').then((module) => ({ default: module.LegacyScene })),
)

const keyFigures = [
  { id: 'total-goals', label: 'Senior goals' },
  { id: 'total-appearances', label: 'Appearances' },
  { id: 'team-trophies', label: 'Team trophies' },
  { id: 'ballon-dor', label: 'Ballons d’Or' },
]

export default function HomePage() {
  const reduced = useReducedMotion()

  useSeo({
    title: `${siteConfig.name} — Cristiano Ronaldo`,
    description:
      'The complete Cristiano Ronaldo documentary: Madeira, Sporting, Manchester United’s two eras, Real Madrid, Juventus, Al Nassr and Portugal.',
    canonicalPath: '/',
  })

  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__backdrop" aria-hidden="true">
          {reduced ? (
            <img src={atmosphereFilm.poster} alt="" width={1280} height={720} />
          ) : (
            <video
              className="hero__video"
              poster={atmosphereFilm.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              tabIndex={-1}
            >
              <source src={atmosphereFilm.webm} type="video/webm" />
              <source src={atmosphereFilm.mp4} type="video/mp4" />
            </video>
          )}
        </div>
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__grain" aria-hidden="true" />

        <div className="container hero__inner">
          <motion.span
            className="hero__eyebrow"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            A football documentary in six chapters
          </motion.span>

          <h1 id="hero-title" className="hero__title">
            <MaskedLine delay={0.25}>The standard</MaskedLine>
            <MaskedLine delay={0.38} className="hero__title-accent">
              is set.
            </MaskedLine>
          </h1>

          <motion.p
            className="hero__lede"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            From Madeira to the world. A journey built on ambition, evolution, and an unrelenting
            pursuit of excellence.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.86 }}
          >
            <Link to="/timeline" className="button button--solid">
              Begin the documentary <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/trophy-room" className="button button--ghost">
              Explore the archive <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <div className="container hero__foot">
          <span>Funchal, Madeira — 32.6669° N, 16.9241° W</span>
          <a className="hero__scroll" href="#prologue">
            <span>Scroll to the prologue</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          <span className="hero__foot-right">1985 — present</span>
        </div>

        <p className="hero__credit">
          Atmosphere film derived from licensed photography ·{' '}
          <Link to="/sources">provenance</Link>
        </p>
      </section>

      <section className="prologue section" id="prologue" aria-labelledby="prologue-title">
        <div className="container">
          <div className="prologue__opening">
            <div>
              <span className="eyebrow">{prologue.eyebrow}</span>
              <h2 id="prologue-title" className="display-xl">
                An island.
                <br />
                A ball.
                <br />
                <span className="text-serif">A way out.</span>
              </h2>
            </div>
            <div className="prologue__lede">
              <p>{prologue.lede}</p>
              <div className="prologue__coordinates">
                <span>Atlantic crossing</span>
                <span>32° 40′ N · 16° 55′ W</span>
              </div>
            </div>
          </div>

          <div className="prologue__body">
            <div className="prologue__plate">
              <EditorialImage
                assetId="portugal-action"
                alt="Cristiano Ronaldo in a Portugal shirt, the Atlantic chapter of his career."
                caption="The island is never far from the shirt."
                ratio="3 / 4"
                frame="portrait"
                sizes="(max-width: 900px) 100vw, 34vw"
              />
              <p className="prologue__plate-note">
                Madeira to Lisbon is roughly 1,000 kilometres by sea. At twelve, he made the move
                that turned an island childhood into a mainland career.
              </p>
            </div>

            <ol className="prologue__beats">
              {prologueBeats.map((beat, index) => (
                <li className="prologue__beat" key={beat.id}>
                  <Reveal delay={index * 0.04}>
                    <span className="prologue__year">{beat.year}</span>
                    <div>
                      <span className="prologue__place">{beat.place}</span>
                      <h3>{beat.title}</h3>
                      <p>{beat.body}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <p className="prologue__closing">{prologue.closing}</p>
        </div>
      </section>

      <section className="chapter-index section" aria-labelledby="chapters-title">
        <div className="container">
          <SectionHeading
            index="01 — 06"
            eyebrow="The career"
            title={
              <span id="chapters-title">
                Six chapters.
                <br />
                <span className="text-serif">One standard.</span>
              </span>
            }
            body="Each chapter has its own light, its own city, its own version of the same demand: improve or be overtaken."
          />

          <ol className="chapter-list">
            {chronology.map((chapter, index) => {
              const asset = getMediaAsset(chapter.imageAsset)
              return (
                <li key={chapter.id}>
                  <Link
                    to={chapter.route}
                    className="chapter-row"
                    style={{ '--row-accent': chapter.palette.accent } as CSSProperties}
                  >
                    <span className="chapter-row__number">{chapter.chapterNumber}</span>
                    <span className="chapter-row__name">
                      <span className="chapter-row__index">
                        {String(index + 1).padStart(2, '0')} / 06
                      </span>
                      <span className="chapter-row__title">{chapter.fullName}</span>
                      <span className="chapter-row__line">{chapter.cardLine}</span>
                    </span>
                    <span className="chapter-row__years">{chapter.years}</span>
                    <span className="chapter-row__thumb" aria-hidden="true">
                      <img
                        src={asset.variants['640'].src}
                        alt=""
                        width={asset.variants['640'].width}
                        height={asset.variants['640'].height}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="chapter-row__arrow" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>

          <div className="chapter-index__footer">
            <p>
              Portugal closes the film — a 23-year international chapter that ended on 5 November
              2026, while the club career continues in Riyadh.
            </p>
            <Link className="text-link" to="/portugal">
              Read the Portugal epilogue <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="emblem section" aria-labelledby="emblem-title">
        <div className="container emblem__grid">
          <div className="emblem__copy">
            <span className="eyebrow">The signature</span>
            <h2 id="emblem-title" className="display-lg">
              One number.
              <br />
              <span className="text-serif">A whole standard.</span>
            </h2>
            <p>
              The mark is not the story. The record is. A sculptural CR7 emblem sits beneath the
              archive as a quiet signature — not a hero, not a badge, not a substitute for the
              photographs.
            </p>

            <dl className="emblem__figures">
              {keyFigures.map((figure) => {
                const stat = careerStats.find((item) => item.id === figure.id)
                return (
                  <div key={figure.id}>
                    <dd>{stat?.value.toLocaleString('en-GB')}</dd>
                    <dt>{figure.label}</dt>
                  </div>
                )
              })}
            </dl>

            <Link className="button button--ghost" to="/statistics">
              Open the record <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <FreshnessStamp className="freshness--emblem" />
          </div>

          <div className="emblem__stage">
            <Suspense
              fallback={
                <div className="legacy-fallback" aria-hidden="true">
                  <span>7</span>
                </div>
              }
            >
              <LegacyScene />
            </Suspense>
            <span className="emblem__caption">
              Interactive emblem · WebGL · pauses off-screen · static fallback
            </span>
          </div>
        </div>
      </section>

      <section className="film-section section" aria-labelledby="film-title">
        <div className="container film-section__grid">
          <div className="film-section__copy">
            <span className="eyebrow">
              <Film size={14} aria-hidden="true" /> The motion archive
            </span>
            <h2 id="film-title" className="display-md">
              A career needs
              <br />
              <span className="text-serif">moving light.</span>
            </h2>
            <p>
              Mode A is a native, fully controlled film player for licensed footage. Mode B is a
              verified cinema stage for official channel films — never a fake player over an embed.
            </p>
            <ul className="film-section__rules">
              <li>
                <Play size={13} aria-hidden="true" /> Native HTML5 controls, keyboard shortcuts and
                pause-on-scroll
              </li>
              <li>
                <ArrowUpRight size={13} aria-hidden="true" /> Official embeds carry their own
                native controls
              </li>
              <li>
                <ArrowUpRight size={13} aria-hidden="true" /> Verification dates are printed beside
                every film
              </li>
            </ul>
          </div>

          <div className="film-section__player">
            <VideoPlayer
              mp4={atmosphereFilm.mp4}
              webm={atmosphereFilm.webm}
              poster={atmosphereFilm.poster}
              title={`${atmosphereFilm.title} — atmosphere film`}
              caption={`${atmosphereFilm.caption} Space to play · M to mute · F for fullscreen.`}
            />
            <p className="film-section__provenance">
              Derived from {atmosphereFilm.provenance.derivedFrom} by{' '}
              {atmosphereFilm.provenance.artist} · {atmosphereFilm.provenance.license} ·{' '}
              <a
                href={atmosphereFilm.provenance.sourcePage}
                target="_blank"
                rel="noreferrer noopener external"
              >
                source
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="archive-teaser section" aria-labelledby="archive-title">
        <div className="container">
          <SectionHeading
            eyebrow="The archive"
            index="The record"
            title={
              <span id="archive-title">
                Everything the film
                <br />
                <span className="text-serif">cannot hold.</span>
              </span>
            }
          />
          <div className="archive-teaser__grid">
            <Link to="/trophy-room" className="archive-tile">
              <span className="archive-tile__number">36</span>
              <h3>Trophy Room</h3>
              <p>Every team honour, separated by club, competition and season.</p>
              <span className="archive-tile__cta">
                Enter the room <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </Link>
            <Link to="/statistics" className="archive-tile">
              <span className="archive-tile__number">988</span>
              <h3>Statistics</h3>
              <p>A single-source record with definitions, exclusions and methodology.</p>
              <span className="archive-tile__cta">
                Read the numbers <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </Link>
            <Link to="/timeline" className="archive-tile">
              <span className="archive-tile__number">{timelineEvents.length}</span>
              <h3>Timeline</h3>
              <p>From a Funchal childhood to a farewell in Lisbon, year by year.</p>
              <span className="archive-tile__cta">
                Follow the chronology <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="farewell" aria-labelledby="farewell-title">
        <div className="container farewell__inner">
          <span className="eyebrow">Portugal · 2003 — 2026</span>
          <h2 id="farewell-title" className="display-xl">
            Twenty-three years.
            <br />
            <span className="text-serif">234 caps. 146 goals.</span>
          </h2>
          <p>
            On 5 November 2026 Cristiano Ronaldo retired from international football. He did not
            retire from football. The distinction matters — and the Portugal chapter is built around
            it.
          </p>
          <Link to="/portugal" className="button button--solid">
            Read the farewell <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
