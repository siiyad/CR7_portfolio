import { Link } from 'react-router-dom'
import { ArrowUpRight, Database, Film, ShieldCheck } from 'lucide-react'
import { PageMasthead } from '../components/layout/PageMasthead'
import { FreshnessStamp } from '../components/ui/FreshnessStamp'
import { mediaCredits } from '../data/media'
import { careerStats, DATA_SNAPSHOT_DATE } from '../data/stats'
import { archiveLinks, atmosphereFilm, verifiedVideos } from '../data/videos'
import { useSeo } from '../hooks/useSeo'
import { siteConfig } from '../config/site'

const statSources = Array.from(
  new Map(careerStats.map((stat) => [stat.sourceUrl, { source: stat.source, url: stat.sourceUrl }])).values(),
)

export default function SourcesPage() {
  useSeo({
    title: 'Sources & credits · CR7 — The Standard',
    description:
      'Full provenance for CR7 — The Standard: Wikimedia Commons photo credits and licences, statistical sources, verified video references and the research pipeline.',
    canonicalPath: '/sources',
  })

  return (
    <main id="main-content" className="page page--archive">
      <PageMasthead
        eyebrow="The archive"
        index="Provenance"
        title={
          <>
            Sources
            <br />
            <span className="text-serif">&amp; credits.</span>
          </>
        }
        lede="Nothing on this site is presented without a trail. Photography is licensed, statistics have named sources, films are verified at the channel, and automated research cannot publish itself."
        meta={
          <>
            <div>
              <strong>{mediaCredits.length}</strong>
              <span>Licensed photographs</span>
            </div>
            <div>
              <strong>{verifiedVideos.length}</strong>
              <span>Verified films</span>
            </div>
            <div>
              <strong>{DATA_SNAPSHOT_DATE}</strong>
              <span>Statistics snapshot</span>
            </div>
          </>
        }
      />

      <section className="section section--tight" aria-labelledby="photo-credits">
        <div className="container">
          <header className="sources-head">
            <div>
              <span className="eyebrow">Photography</span>
              <h2 id="photo-credits" className="display-md">
                Licensed, named, linked.
              </h2>
            </div>
            <p>
              Every photograph is served from this project’s own WebP derivatives. The original
              Commons file, artist and licence are linked below. No unlicensed press image is used.
            </p>
          </header>

          <ul className="credit-grid">
            {mediaCredits.map((asset) => (
              <li key={asset.id}>
                <img
                  src={asset.variants['640'].src}
                  alt=""
                  width={asset.variants['640'].width}
                  height={asset.variants['640'].height}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h3>{asset.title.replace(/^File:/, '').replace(/_/g, ' ')}</h3>
                  <p>{asset.artist}</p>
                  <a href={asset.sourcePage} target="_blank" rel="noreferrer noopener external">
                    {asset.license} <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  <a href={asset.licenseUrl} target="_blank" rel="noreferrer noopener external">
                    Licence text <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  <small>{asset.modifications}</small>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section sources-stat" aria-labelledby="stat-sources">
        <div className="container sources-stat__grid">
          <div>
            <span className="eyebrow">Statistics</span>
            <h2 id="stat-sources" className="display-md">
              A documented snapshot.
            </h2>
            <p>
              The site uses a fixed verification snapshot. When official data changes, the central
              files in <code>src/data/</code> are updated and the verification date moves with them.
            </p>
            <FreshnessStamp />
            <Link className="text-link" to="/statistics">
              Read the definitions and methodology <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
          <ul className="source-list">
            {statSources.map((source) => (
              <li key={source.url}>
                <Database size={15} aria-hidden="true" />
                <div>
                  <span>{source.source}</span>
                  <a href={source.url} target="_blank" rel="noreferrer noopener external">
                    {source.url.replace('https://', '')} <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="film-sources">
        <div className="container">
          <header className="sources-head">
            <div>
              <span className="eyebrow">Motion</span>
              <h2 id="film-sources" className="display-md">
                Films and their verification.
              </h2>
            </div>
            <p>
              Video IDs were read from official channel feeds and resolved through oEmbed before being
              added. Embeds remain under the channel’s control and can be revoked at any time.
            </p>
          </header>

          <div className="source-films">
            {verifiedVideos.map((video) => (
              <article key={video.id}>
                <Film size={17} aria-hidden="true" />
                <div>
                  <h3>{video.title}</h3>
                  <p>
                    {video.channel} · published {video.published} · verified {video.verifiedAt}
                  </p>
                  <a href={video.watchUrl} target="_blank" rel="noreferrer noopener external">
                    Watch at source <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
            <article>
              <Film size={17} aria-hidden="true" />
              <div>
                <h3>{atmosphereFilm.title} — atmosphere film</h3>
                <p>
                  Derived from {atmosphereFilm.provenance.derivedFrom} by{' '}
                  {atmosphereFilm.provenance.artist} · {atmosphereFilm.provenance.license}.{' '}
                  {atmosphereFilm.provenance.modifications}
                </p>
                <a
                  href={atmosphereFilm.provenance.sourcePage}
                  target="_blank"
                  rel="noreferrer noopener external"
                >
                  Original photograph <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

          <div className="source-channels">
            {archiveLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer noopener external"
              >
                {link.channel} <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section sources-research" aria-labelledby="research">
        <div className="container sources-research__grid">
          <div>
            <span className="eyebrow">
              <ShieldCheck size={14} aria-hidden="true" /> Research pipeline
            </span>
            <h2 id="research" className="display-md">
              AI can research.
              <br />
              <span className="text-serif">It cannot publish.</span>
            </h2>
            <p>
              An optional server-side Gemini research pipeline can gather current public information
              with Google Search grounding. It writes a review draft only. Established statistics,
              trophies and career history are never overwritten automatically.
            </p>
            <p>
              The deployed website continues to use the verified static snapshot even if Gemini is
              unavailable, rate-limited or returns nothing reliable.
            </p>
            <span className="research-endpoint">
              POST /api/ronaldo-research · administrator bearer token required
            </span>
          </div>

          <div className="research-facts">
            <div>
              <span>Last approved data update</span>
              <strong>{DATA_SNAPSHOT_DATE}</strong>
            </div>
            <div>
              <span>Review gate</span>
              <strong>Required</strong>
            </div>
            <div>
              <span>Public endpoint</span>
              <strong>Disabled</strong>
            </div>
            <div>
              <span>Fallback</span>
              <strong>Static verified data</strong>
            </div>
            <p>
              The draft path is <code>src/data/generated/ronaldo-research-draft.json</code>. A human
              must compare each proposed change before anything reaches <code>src/data/</code>.
            </p>
          </div>
        </div>
      </section>

      <section className="section sources-legal">
        <div className="container">
          <p>
            CR7 — The Standard is an independent editorial project. It is not affiliated with
            Cristiano Ronaldo, Sporting CP, Manchester United, Real Madrid, Juventus, Al Nassr,
            FIFA, UEFA or the Portuguese Football Federation. Club and competition names are used
            descriptively. Photographs remain the property of their creators under the licences
            listed above.
          </p>
          <p>
            Creator: <a href={siteConfig.creator.url} target="_blank" rel="noreferrer noopener external">Siyad</a>.
            Canonical production origin: <code>{siteConfig.canonicalOrigin}</code>.
          </p>
        </div>
      </section>
    </main>
  )
}
