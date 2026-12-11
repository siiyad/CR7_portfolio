import { PageMasthead } from '../components/layout/PageMasthead'
import { StatsDashboard } from '../components/stats/StatsDashboard'
import { careerStats, clubGoals, DATA_SNAPSHOT_DATE } from '../data/stats'
import { useSeo } from '../hooks/useSeo'

export default function StatsPage() {
  const goals = careerStats.find((stat) => stat.id === 'total-goals')

  useSeo({
    title: 'Career statistics · CR7 — The Standard',
    description:
      'The verified Cristiano Ronaldo career record: 988 senior goals, 1,350 appearances, goals by club, Portugal’s 234 caps and 146 goals, records and methodology.',
    canonicalPath: '/statistics',
  })

  return (
    <main id="main-content" className="page page--archive">
      <PageMasthead
        eyebrow="The archive"
        index="Statistics"
        title={
          <>
            The career
            <br />
            <span className="text-serif">dashboard.</span>
          </>
        }
        lede="One central data layer. Every headline figure carries a definition, an inclusion rule, a source and a verification date. Where the record is contested, the page says so."
        meta={
          <>
            <div>
              <strong>{goals?.value.toLocaleString('en-GB') ?? '988'}</strong>
              <span>Senior goals</span>
            </div>
            <div>
              <strong>{clubGoals.length}</strong>
              <span>Senior clubs</span>
            </div>
            <div>
              <strong>{DATA_SNAPSHOT_DATE}</strong>
              <span>Verification snapshot</span>
            </div>
          </>
        }
      />

      <section className="section section--tight">
        <div className="container">
          <StatsDashboard />
        </div>
      </section>
    </main>
  )
}
