import { ArrowUpRight, Radio } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { ChapterNav } from '../components/career/ChapterNav'
import { EditorialImage } from '../components/media/EditorialImage'
import { ArchiveLinkCard } from '../components/media/ArchiveVideo'
import { FreshnessStamp } from '../components/ui/FreshnessStamp'
import { chapterMap } from '../data/chapters'
import { teamAchievements } from '../data/achievements'
import { careerStats } from '../data/stats'
import { getArchiveLinksForChapter } from '../data/videos'
import { useSeo } from '../hooks/useSeo'

const milestones = [
  {
    date: 'January 2023',
    title: 'Riyadh',
    body: 'The move to Al Nassr is completed and a new league, a new continent and a new audience enter the career.',
  },
  {
    date: '2023',
    title: 'Arab Club Champions Cup',
    body: 'A first team trophy with Al Nassr, in the Arab Club Champions Cup.',
  },
  {
    date: '2023—24 & 2024—25',
    title: 'Saudi Pro League Golden Boot',
    body: 'Back-to-back league top-scorer awards mark the Saudi chapter’s scoring standard.',
  },
  {
    date: 'June 2025',
    title: 'Contract to 2027',
    body: 'An extension keeps the chapter active through June 2027.',
  },
  {
    date: '2025—26',
    title: 'Saudi Pro League champions',
    body: 'Al Nassr win the 2025—26 Saudi Pro League title — the second team honour of the spell.',
  },
  {
    date: '10 December 2026',
    title: 'The active record',
    body: '165 appearances, 141 goals and a career total of 988 senior goals. The pursuit of 1,000 continues.',
  },
]

export default function AlNassrPage() {
  const chapter = chapterMap['al-nassr']
  const honours = teamAchievements.filter((item) => item.chapter === 'al-nassr')
  const careerGoals = careerStats.find((stat) => stat.id === 'total-goals')?.value ?? 988
  const remaining = Math.max(0, 1000 - careerGoals)
  const progress = Math.min(100, (careerGoals / 1000) * 100)

  useSeo({
    title: 'Al Nassr · CR7 — The Standard',
    description:
      'The active Al Nassr chapter: 141 goals, the 2025–26 Saudi Pro League title, back-to-back Golden Boots, a contract to 2027 and the pursuit of 1,000 career goals.',
    canonicalPath: '/al-nassr',
  })

  return (
    <main id="main-content" className="page page--al-nassr">
      <ChapterHero chapter={chapter}>
        <span className="live-badge">
          <Radio size={13} aria-hidden="true" /> Active club chapter
        </span>
      </ChapterHero>

      <section className="section nassr-now">
        <div className="container nassr-now__grid">
          <div className="nassr-now__copy">
            <span className="eyebrow">The ongoing chapter</span>
            <h2 className="display-lg">
              The record is still
              <br />
              <span className="text-serif">being written.</span>
            </h2>
            <p>
              Al Nassr is not an epilogue. It is the active present: a club chapter under contract
              through June 2027, with a league title won in 2025—26 and a scoring record that has
              already passed 140 goals in Riyadh.
            </p>
            <p>
              It is also the chapter that makes the retirement distinction concrete. The Portugal
              international career ended in November 2026. The club career did not.
            </p>

            <dl className="nassr-now__figures">
              <div>
                <dd>165</dd>
                <dt>Al Nassr appearances</dt>
              </div>
              <div>
                <dd>141</dd>
                <dt>Al Nassr goals</dt>
              </div>
              <div>
                <dd>2027</dd>
                <dt>Contract horizon</dt>
              </div>
            </dl>
          </div>

          <div className="nassr-now__media">
            <EditorialImage
              assetId="al-nassr"
              alt="Cristiano Ronaldo playing for Al Nassr in 2023."
              caption="Riyadh, 2023 — the beginning of the Saudi chapter."
              ratio="4 / 5"
              sizes="(max-width: 980px) 100vw, 38vw"
            />
          </div>

          <aside className="nassr-tracker" aria-labelledby="nassr-tracker-title">
            <span className="eyebrow">Milestone tracker</span>
            <h3 id="nassr-tracker-title">The pursuit of 1,000</h3>
            <div
              className="nassr-tracker__bar"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={1000}
              aria-valuenow={careerGoals}
              aria-label={`Career goals: ${careerGoals} of 1000`}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            <div className="nassr-tracker__numbers">
              <span>
                <strong>{careerGoals}</strong> senior goals
              </span>
              <span>
                <strong>{remaining}</strong> to 1,000
              </span>
            </div>
            <p>
              Snapshot figure. Al Nassr totals update in the central data layer, not in the page
              markup.
            </p>
            <FreshnessStamp context="Career goals" />
            <span className="nassr-tracker__badge">
              <Radio size={12} aria-hidden="true" /> Season active at snapshot
            </span>
          </aside>
        </div>
      </section>

      <section className="section nassr-ledger">
        <div className="container">
          <header className="nassr-ledger__head">
            <span className="eyebrow">Saudi chapter</span>
            <h2 className="display-md">Two trophies. Two Golden Boots. One active contract.</h2>
          </header>

          <div className="nassr-ledger__grid">
            <div className="nassr-trophies">
              {honours.map((honour) => (
                <article key={honour.id} className="nassr-trophy">
                  <span className="nassr-trophy__count">×{honour.count}</span>
                  <div>
                    <h3>{honour.name}</h3>
                    <p>{honour.years.join(' · ')}</p>
                    <span>{honour.description}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="nassr-ledger__note">
              <span className="eyebrow">Competition context</span>
              <p>
                The Saudi Pro League title of 2025—26 and the 2023 Arab Club Champions Cup are both
                counted as official team honours in the archive. Continental AFC Champions League
                Elite campaigns are tracked as competition context, not as trophies.
              </p>
              <p>
                Transfer rumours, unconfirmed contract stories and unverified league statistics are
                deliberately excluded. When the season advances, the central snapshot is updated
                first.
              </p>
              <a
                className="text-link"
                href="https://www.alnassr.sa/"
                target="_blank"
                rel="noreferrer noopener external"
              >
                Al Nassr official site <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section nassr-milestones">
        <div className="container">
          <span className="eyebrow">Since January 2023</span>
          <h2 className="display-md">The chapter, in order.</h2>
          <ol className="nassr-milestones__list">
            {milestones.map((milestone, index) => (
              <li key={milestone.title}>
                <span className="nassr-milestones__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="nassr-milestones__date">{milestone.date}</span>
                <div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="nassr-archive">
        <div className="container">
          <div className="archive-head">
            <div>
              <span className="eyebrow">Official archive</span>
              <h2 id="nassr-archive" className="display-md">
                Riyadh, at the source.
              </h2>
            </div>
            <p>Club footage and official channels, opened externally.</p>
          </div>
          <div className="archive-links">
            {getArchiveLinksForChapter('al-nassr').map((link) => (
              <ArchiveLinkCard key={link.id} link={link} />
            ))}
          </div>
        </div>
      </section>

      <ChapterNav current="al-nassr" />
    </main>
  )
}
