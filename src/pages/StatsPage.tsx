import { StatsDashboard } from '../components/stats/StatsDashboard'
import { Reveal } from '../components/ui/Reveal'
import { careerStats, DATA_SNAPSHOT_DATE } from '../data/stats'
import { useSeo } from '../hooks/useSeo'

export default function StatsPage() {
  useSeo({
    title: 'Career statistics · CR7 — The Legacy',
    description:
      'Cristiano Ronaldo’s dated career statistics dashboard: 988 senior goals, 1,350 appearances, 36 team trophies and verified competition scopes.',
    canonicalPath: '/statistics',
  })

  return (
    <main className="page-shell" id="main-content">
      <section className="section" style={{ paddingTop: 'calc(var(--header-h) + 3rem)', paddingBottom: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">Numbers with evidence</span>
            <h1 className="page-title" style={{ marginTop: '0.8rem' }}>
              The career dashboard
            </h1>
            <p className="lede" style={{ marginTop: '1.4rem' }}>
              Every figure states what is included, where it comes from and when it was verified. Disputed
              or inconsistent totals are explained rather than hidden.
            </p>
          </Reveal>
        </div>
      </section>

      <StatsDashboard />

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="stat-sources">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Source ledger</span>
            <h2 id="stat-sources">What each number uses</h2>
            <p>
              Snapshot date: <strong>{DATA_SNAPSHOT_DATE}</strong>. Club totals use competitive senior
              first-team matches only.
            </p>
          </div>
          <div className="table-scroll">
            <table className="source-table">
              <caption className="sr-only">Career statistic sources and verification dates</caption>
              <thead>
                <tr>
                  <th scope="col">Figure</th>
                  <th scope="col">Included</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                {careerStats.map((stat) => (
                  <tr key={stat.id}>
                    <td>
                      <strong>{stat.label}</strong>
                      <div>{stat.value.toLocaleString()}</div>
                    </td>
                    <td>{stat.included}</td>
                    <td>
                      <a href={stat.sourceUrl} target="_blank" rel="noreferrer noopener external">
                        {stat.source}
                      </a>
                      <div>Verified {stat.verifiedAt}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  )
}
