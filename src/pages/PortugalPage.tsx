import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { ChapterNav } from '../components/career/ChapterNav'
import { EditorialImage } from '../components/media/EditorialImage'
import { VerifiedFilm, ArchiveLinkCard } from '../components/media/ArchiveVideo'
import { FreshnessStamp } from '../components/ui/FreshnessStamp'
import { Reveal } from '../components/ui/Reveal'
import { chapterMap } from '../data/chapters'
import { getArchiveLinksForChapter, verifiedVideos } from '../data/videos'
import { useSeo } from '../hooks/useSeo'

const chronicle = [
  {
    year: '2003',
    title: 'A debut at nineteen',
    body: 'The senior Portugal debut arrives against Kazakhstan on 20 August 2003. A 23-year international career begins without ceremony.',
  },
  {
    year: '2004',
    title: 'A final at home',
    body: 'Portugal reach the EURO 2004 final on home soil. Greece win it. The teenager leaves the tournament as a senior international with a first major final behind him.',
  },
  {
    year: '2006',
    title: 'The first World Cup',
    body: 'A first World Cup appearance in Germany, a first World Cup goal, and a run to the semi-finals. The international stage is no longer unfamiliar.',
  },
  {
    year: '2016',
    title: 'Paris, and the trophy',
    body: 'Portugal win UEFA EURO 2016, beating France in the final at the Stade de France. Ronaldo lifts the first major trophy of his international career.',
  },
  {
    year: '2019',
    title: 'The Nations League, at home',
    body: 'The first UEFA Nations League title is won in Portugal. Two years later he becomes the men’s all-time international top scorer.',
  },
  {
    year: '2022',
    title: 'A fifth World Cup',
    body: 'In Qatar he becomes the first male player to score at five World Cups. Portugal’s tournament ends in the quarter-finals.',
  },
  {
    year: '2025',
    title: 'A second Nations League',
    body: 'Portugal win the 2024–25 UEFA Nations League, adding a third major international trophy to the chapter.',
  },
  {
    year: '2026',
    title: 'A sixth World Cup',
    body: 'A sixth World Cup appearance — 2006, 2010, 2014, 2018, 2022 and 2026 — and the first male player to score at six World Cups. The international chapter reaches its final page.',
  },
]

export default function PortugalPage() {
  const chapter = chapterMap.portugal

  useSeo({
    title: 'Portugal · CR7 — The Standard',
    description:
      'Twenty-three years, 234 caps and 146 goals: Cristiano Ronaldo’s Portugal career, from EURO 2004 to the 2026 World Cup and his international retirement.',
    canonicalPath: '/portugal',
  })

  return (
    <main id="main-content" className="page page--portugal">
      <ChapterHero chapter={chapter}>
        <a className="button button--solid" href="#farewell">
          The farewell <ArrowDownIcon />
        </a>
      </ChapterHero>

      <section className="section section--tight">
        <div className="container chronicle-intro">
          <span className="eyebrow">2003 — 2026 · The chronicle</span>
          <h2 className="display-lg">
            The longest chapter
            <br />
            <span className="text-serif">was never the quietest.</span>
          </h2>
          <p>
            Portugal is the through-line. It runs across every club, every transfer and every
            season — a national shirt worn for twenty-three years, through six World Cups and three
            major finals won.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container chronicle">
          {chronicle.map((entry, index) => (
            <Reveal key={entry.year} delay={index * 0.03}>
              <article className="chronicle__row">
                <span className="chronicle__year">{entry.year}</span>
                <div className="chronicle__copy">
                  <h3>{entry.title}</h3>
                  <p>{entry.body}</p>
                </div>
                <span className="chronicle__mark" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="portugal-plate">
        <div className="container portugal-plate__grid">
          <EditorialImage
            assetId="portugal-hero"
            alt="Cristiano Ronaldo in a Portugal national-team shirt."
            caption="Portugal, 2003—2026. The international record: 234 caps, 146 goals."
            ratio="4 / 5"
            sizes="(max-width: 900px) 100vw, 48vw"
          />
          <div className="portugal-plate__copy">
            <span className="eyebrow">The international record</span>
            <h2 className="display-md">The numbers are the ending, not the story.</h2>
            <dl className="portugal-plate__figures">
              <div>
                <dd>234</dd>
                <dt>Senior caps · men’s world record</dt>
              </div>
              <div>
                <dd>146</dd>
                <dt>International goals · men’s world record</dt>
              </div>
              <div>
                <dd>3</dd>
                <dt>Major international titles</dt>
              </div>
              <div>
                <dd>10</dd>
                <dt>Documented senior Portugal hat-tricks</dt>
              </div>
            </dl>
            <FreshnessStamp />
          </div>
        </div>
      </section>

      <section className="section" id="farewell">
        <div className="container farewell-page">
          <header className="farewell-page__head">
            <span className="eyebrow">Epilogue · 5 November 2026</span>
            <h2 className="display-xl">
              23 years
              <br />
              <span className="text-serif">in red &amp; green.</span>
            </h2>
          </header>

          <div className="farewell-page__body">
            <div className="farewell-page__text">
              <p className="lede">
                On 5 November 2026, Cristiano Ronaldo announced his retirement from international
                football. It ended a Portugal career that began in 2003 and closed with 234 caps and
                146 goals — both men’s world records.
              </p>
              <p>
                The distinction is essential: this was retirement from the Portugal national team,
                not from professional club football. The Al Nassr chapter remains active, under a
                contract through June 2027.
              </p>
              <p>
                The farewell was published by his own channel on the same day. It is embedded here
                with its native controls, not wrapped in a custom player that pretends to control
                someone else’s film.
              </p>
              <div className="farewell-page__facts">
                <div>
                  <Check size={14} aria-hidden="true" />
                  <span>International retirement only</span>
                </div>
                <div>
                  <Check size={14} aria-hidden="true" />
                  <span>Club career continues at Al Nassr</span>
                </div>
                <div>
                  <Check size={14} aria-hidden="true" />
                  <span>234 caps · 146 goals · six World Cups</span>
                </div>
              </div>
            </div>

            <VerifiedFilm video={verifiedVideos[0]} posterAsset="portugal-action" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="portugal-archive">
        <div className="container">
          <div className="archive-head">
            <div>
              <span className="eyebrow">Official archive</span>
              <h2 id="portugal-archive" className="display-md">
                Watch at the source.
              </h2>
            </div>
            <p>
              Every destination below belongs to the organisation that produced the footage. Nothing
              is re-hosted and no video ID is invented.
            </p>
          </div>
          <div className="archive-links">
            {getArchiveLinksForChapter('portugal').map((link) => (
              <ArchiveLinkCard key={link.id} link={link} />
            ))}
          </div>
          <div className="inline-cta">
            <Link className="text-link" to="/timeline">
              Place the farewell in the full chronology <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <a
              className="text-link"
              href="https://www.fpf.pt/"
              target="_blank"
              rel="noreferrer noopener external"
            >
              Portuguese Football Federation <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ChapterNav current="portugal" />
    </main>
  )
}

function ArrowDownIcon() {
  return <ArrowRight size={15} aria-hidden="true" className="icon-rotate-90" />
}
