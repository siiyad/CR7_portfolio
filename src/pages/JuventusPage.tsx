import { ArrowUpRight } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { ChapterNav } from '../components/career/ChapterNav'
import { EditorialImage } from '../components/media/EditorialImage'
import { ArchiveLinkCard } from '../components/media/ArchiveVideo'
import { chapterMap } from '../data/chapters'
import { teamAchievements } from '../data/achievements'
import { getArchiveLinksForChapter } from '../data/videos'
import { useSeo } from '../hooks/useSeo'

const juventusSeasons = [
  {
    season: '2018—19',
    goals: 28,
    apps: 43,
    note: 'Serie A in the first season. The Supercoppa follows in January 2019.',
  },
  {
    season: '2019—20',
    goals: 37,
    apps: 46,
    note: 'A career-high season in Turin; a second consecutive Serie A title.',
  },
  {
    season: '2020—21',
    goals: 36,
    apps: 45,
    note: 'Capocannoniere, the Coppa Italia and a second Supercoppa.',
  },
]

export default function JuventusPage() {
  const chapter = chapterMap.juventus
  const honours = teamAchievements.filter((item) => item.chapter === 'juventus')

  useSeo({
    title: 'Juventus · CR7 — The Standard',
    description:
      'The Turin chapter: 134 appearances, 101 goals, two Serie A titles, the Coppa Italia and the 2020–21 Capocannoniere.',
    canonicalPath: '/juventus',
  })

  return (
    <main id="main-content" className="page page--juventus">
      <ChapterHero chapter={chapter} />

      <section className="section juve-monolith">
        <div className="container juve-monolith__grid">
          <div className="juve-monolith__figure" aria-hidden="true">
            <span>101</span>
            <small>goals</small>
          </div>

          <div className="juve-monolith__copy">
            <span className="eyebrow">Turin · 2018 — 2021</span>
            <h2 className="display-lg">
              Less noise.
              <br />
              <span className="text-serif">More precision.</span>
            </h2>
            <p className="drop-cap">
              Juventus was the chapter of adaptation. A forward who had spent nine years as the
              centre of Madrid’s universe arrived in a league built on structure, and had to learn to
              live inside it.
            </p>
            <p>
              The result was not a decline but a recalibration: 101 goals in 134 appearances, two
              Serie A titles, a Coppa Italia, two Supercoppe and the 2020—21 Capocannoniere. The
              black-and-white chapter is quieter than Madrid. It is not smaller.
            </p>
          </div>

          <div className="juve-monolith__media">
            <EditorialImage
              assetId="juventus"
              alt="Cristiano Ronaldo in a Juventus shirt during the 2019–20 season."
              caption="Turin, 2019–20: 37 goals in a single Juventus season."
              ratio="4 / 5"
              sizes="(max-width: 1024px) 100vw, 30vw"
            />
          </div>
        </div>
      </section>

      <section className="section juve-season-grid">
        <div className="container">
          <header className="juve-season-grid__head">
            <span className="eyebrow">Season by season</span>
            <h2 className="display-md">Three seasons. One hundred and one goals.</h2>
          </header>

          <div className="juve-season-grid__table" role="table" aria-label="Juventus seasons">
            <div className="juve-season-grid__row juve-season-grid__row--head" role="row">
              <span role="columnheader">Season</span>
              <span role="columnheader">Apps</span>
              <span role="columnheader">Goals</span>
              <span role="columnheader">Context</span>
            </div>
            {juventusSeasons.map((season) => (
              <div className="juve-season-grid__row" role="row" key={season.season}>
                <span role="cell" className="juve-season-grid__season">
                  {season.season}
                </span>
                <span role="cell">{season.apps}</span>
                <span role="cell" className="juve-season-grid__goals">
                  {season.goals}
                </span>
                <span role="cell">{season.note}</span>
              </div>
            ))}
            <div className="juve-season-grid__row juve-season-grid__row--total" role="row">
              <span role="cell">Total</span>
              <span role="cell">134</span>
              <span role="cell">101</span>
              <span role="cell">All senior competitions</span>
            </div>
          </div>
        </div>
      </section>

      <section className="juve-archive-plate">
        <div className="container juve-archive-plate__grid">
          <div>
            <span className="eyebrow">The honours</span>
            <h2 className="display-md">
              Five trophies,
              <br />
              <span className="text-serif">in three years.</span>
            </h2>
            <ul className="juve-honours">
              {honours.map((honour) => (
                <li key={honour.id}>
                  <span className="juve-honours__count">×{honour.count}</span>
                  <span className="juve-honours__name">{honour.name}</span>
                  <span className="juve-honours__years">{honour.years.join(' · ')}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="juve-archive-plate__note">
            <span className="juve-archive-plate__label">Tactical note</span>
            <p>
              The Juventus years are often reduced to a single question about Champions League
              outcomes. That framing misses the chapter’s actual shape: a serial winner adapting his
              game to a different league, and still scoring at a rate that placed him at the top of
              Serie A.
            </p>
            <p>
              No hypothetical trophy is counted. The five official honours above are the full team
              record of the spell.
            </p>
            <a
              className="text-link"
              href="https://www.juventus.com/"
              target="_blank"
              rel="noreferrer noopener external"
            >
              Juventus official site <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="juve-archive">
        <div className="container">
          <div className="archive-head">
            <div>
              <span className="eyebrow">Official archive</span>
              <h2 id="juve-archive" className="display-md">
                The Turin tape.
              </h2>
            </div>
            <p>Official club footage, opened at the source.</p>
          </div>
          <div className="archive-links">
            {getArchiveLinksForChapter('juventus').map((link) => (
              <ArchiveLinkCard key={link.id} link={link} />
            ))}
          </div>
        </div>
      </section>

      <ChapterNav current="juventus" />
    </main>
  )
}
