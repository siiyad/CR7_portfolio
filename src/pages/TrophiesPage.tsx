import { PageMasthead } from '../components/layout/PageMasthead'
import { TrophyRoom } from '../components/trophies/TrophyRoom'
import { FreshnessStamp } from '../components/ui/FreshnessStamp'
import { teamAchievements, individualAchievements, sumTrophyCount } from '../data/achievements'
import { useSeo } from '../hooks/useSeo'

export default function TrophiesPage() {
  const teamTotal = sumTrophyCount(teamAchievements)

  useSeo({
    title: 'Trophy room · CR7 — The Standard',
    description:
      'The complete Cristiano Ronaldo trophy room: 36 official team honours by club and competition, plus individual awards, with seasons and chapter links.',
    canonicalPath: '/trophy-room',
  })

  return (
    <main id="main-content" className="page page--archive">
      <PageMasthead
        eyebrow="The archive"
        index="Honours"
        title={
          <>
            The trophy
            <br />
            <span className="text-serif">room.</span>
          </>
        }
        lede="Thirty-six official team honours, separated by club, competition and season. Individual awards are held in a separate ledger and are never folded into the team total."
        meta={
          <>
            <div>
              <strong>{teamTotal}</strong>
              <span>Team honours</span>
            </div>
            <div>
              <strong>{individualAchievements.length}</strong>
              <span>Individual entries</span>
            </div>
            <div>
              <strong>{teamAchievements.length}</strong>
              <span>Trophy records</span>
            </div>
          </>
        }
      />

      <section className="section section--tight">
        <div className="container">
          <TrophyRoom />
          <FreshnessStamp className="trophy-room__stamp" />
          <p className="archive-footnote">
            Counting rules: official senior team honours only. Runner-up finishes, friendlies,
            exhibition tournaments and unofficial competitions are excluded. The 2025—26 Saudi Pro
            League title is included; the active season is otherwise not projected forward.
          </p>
        </div>
      </section>
    </main>
  )
}
