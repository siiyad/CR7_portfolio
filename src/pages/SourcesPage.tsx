import { ShieldCheck } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { methodologyNotes } from '../data/stats'
import { mediaCredits } from '../data/media'
import { useSeo } from '../hooks/useSeo'

const sourceLedger = [
  {
    source: 'Career achievements and statistics compilation',
    uses: 'Club and international totals, honours, individual awards, records and season figures.',
    url: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo',
    verified: '2026-12-10',
  },
  {
    source: 'Cristiano Ronaldo main profile',
    uses: 'International appearance and goal totals, Portugal chronology and the November 2026 retirement record.',
    url: 'https://en.wikipedia.org/wiki/Cristiano_Ronaldo',
    verified: '2026-12-10',
  },
  {
    source: 'BBC Sport: Ronaldo retires from international football',
    uses: 'Confirmation of the 5 November 2026 Portugal retirement announcement.',
    url: 'https://www.bbc.com/sport/football/articles/cme8rxx2e1w9o',
    verified: '2026-12-10',
  },
  {
    source: 'Cristiano Ronaldo official website',
    uses: 'Official career and commercial destination; social links are limited to public official profiles.',
    url: 'https://www.cristianoronaldo.com/',
    verified: '2026-12-10',
  },
  {
    source: 'Wikimedia Commons API',
    uses: 'Authentic photography, creator attribution, source pages and license verification.',
    url: 'https://commons.wikimedia.org/w/api.php',
    verified: '2026-12-10',
  },
]

export default function SourcesPage() {
  useSeo({
    title: 'Sources & credits · CR7 — The Legacy',
    description:
      'Verification dates, statistical methodology and licensed photography credits behind CR7 — The Legacy.',
    canonicalPath: '/sources',
  })

  return (
    <main className="page-shell" id="main-content">
      <section className="section" style={{ paddingTop: 'calc(var(--header-h) + 3rem)' }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">
              <ShieldCheck size={15} aria-hidden="true" /> Trust layer
            </span>
            <h1 className="page-title" style={{ marginTop: '0.8rem' }}>
              Sources & credits
            </h1>
            <p className="lede" style={{ marginTop: '1.4rem' }}>
              This is a frontend-only digital museum. It does not invent records, and it does not present
              changing football statistics as permanent truth.
            </p>
          </Reveal>

          <div className="grid-2" style={{ marginTop: '2.5rem' }}>
            {methodologyNotes.map((note) => (
              <Reveal key={note.title}>
                <article className="card">
                  <h3>{note.title}</h3>
                  <p>{note.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight section" aria-labelledby="ledger">
        <div className="container">
          <SectionHeading
            eyebrow="Evidence"
            title="Source ledger"
            description="Changing career figures use the listed sources and verification date. Future updates must change both."
            id="ledger"
          />
          <div className="table-scroll">
            <table className="source-table">
              <caption className="sr-only">Sources and verification dates</caption>
              <thead>
                <tr>
                  <th scope="col">Source</th>
                  <th scope="col">Used for</th>
                  <th scope="col">Verified</th>
                </tr>
              </thead>
              <tbody>
                {sourceLedger.map((row) => (
                  <tr key={row.url}>
                    <td>
                      <a href={row.url} target="_blank" rel="noreferrer noopener external">
                        {row.source}
                      </a>
                    </td>
                    <td>{row.uses}</td>
                    <td>{row.verified}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="image-credits">
        <div className="container">
          <SectionHeading
            eyebrow="Media provenance"
            title="Photography credits"
            description="Images are resized and converted to WebP for delivery; the original author and license remain attached."
            id="image-credits"
          />
          <div className="grid-3">
            {mediaCredits.map((credit) => (
              <article key={credit.id} className="card">
                <h3>{credit.title.replace('File:', '')}</h3>
                <p>
                  {credit.artist} ·{' '}
                  <a href={credit.licenseUrl} target="_blank" rel="noreferrer noopener external">
                    {credit.license}
                  </a>
                </p>
                <p style={{ marginTop: '0.6rem' }}>
                  <a href={credit.sourcePage} target="_blank" rel="noreferrer noopener external">
                    View original source
                  </a>
                </p>
                <small style={{ display: 'block', marginTop: '0.7rem', color: 'var(--muted)' }}>
                  {credit.modifications}
                </small>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
