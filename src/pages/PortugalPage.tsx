import { Link } from 'react-router-dom'
import { ArrowRight, Flag, Globe, Medal, ShieldCheck } from 'lucide-react'
import { ChapterHero } from '../components/career/ChapterHero'
import { chapterMap } from '../data/chapters'
import { EditorialImage } from '../components/media/EditorialImage'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StatCounter } from '../components/ui/StatCounter'
import { useSeo } from '../hooks/useSeo'

const tournaments = [
  {
    title: 'UEFA EURO 2004',
    result: 'Runner-up',
    detail: 'The home tournament that introduced the 19-year-old to world football.',
    tone: 'silver',
  },
  {
    title: 'FIFA World Cup 2006',
    result: 'Fourth place',
    detail: 'A young Portugal side reaches the semi-final in Germany.',
    tone: 'participation',
  },
  {
    title: 'UEFA EURO 2012',
    result: 'Semi-final',
    detail: 'Joint top scorer with three goals and a place in the team of the tournament.',
    tone: 'participation',
  },
  {
    title: 'UEFA EURO 2016',
    result: 'Winner',
    detail: 'Portugal’s first major international trophy, won in Paris against France.',
    tone: 'gold',
  },
  {
    title: 'UEFA Nations League 2019',
    result: 'Winner',
    detail: 'Portugal beat the Netherlands in Porto to win the inaugural edition.',
    tone: 'gold',
  },
  {
    title: 'UEFA EURO 2020',
    result: 'Round of 16',
    detail: 'Five goals make Ronaldo the tournament’s Golden Boot winner.',
    tone: 'award',
  },
  {
    title: 'FIFA World Cup 2022',
    result: 'Quarter-final',
    detail: 'He becomes the first male player to score in five World Cups.',
    tone: 'record',
  },
  {
    title: 'UEFA Nations League 2025',
    result: 'Winner',
    detail: 'Portugal beat Spain on penalties after a 2—2 final in Munich.',
    tone: 'gold',
  },
  {
    title: 'FIFA World Cup 2026',
    result: 'Sixth World Cup',
    detail: 'Five appearances and three goals in North America complete the international journey.',
    tone: 'record',
  },
  {
    title: 'Portugal retirement',
    result: '5 November 2026',
    detail: 'The senior international chapter ends after 234 caps and 146 goals.',
    tone: 'record',
  },
]

export default function PortugalPage() {
  useSeo({
    title: 'Portugal · CR7 — The Legacy',
    description:
      'Cristiano Ronaldo’s complete Portugal legacy: 234 caps, 146 goals, EURO 2016, two Nations League titles and six World Cups.',
    canonicalPath: '/portugal',
  })

  return (
    <main className="page-shell" id="main-content">
      <ChapterHero chapter={chapterMap.portugal}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <span className="chip">International chapter concluded</span>
          <span className="chip">Retired 5 November 2026</span>
        </div>
      </ChapterHero>

      <section className="section" aria-labelledby="record">
        <div className="container">
          <SectionHeading
            eyebrow="Permanent record"
            title="A Portugal career without precedent"
            description="The record is separated into participation, victories, individual tournament awards and all-time marks."
            id="record"
          />
          <div className="stat-grid">
            <StatCounter value={234} label="Senior caps" detail="Men’s world record." accent />
            <StatCounter value={146} label="Senior goals" detail="Men’s world record." accent />
            <StatCounter value={3} label="Major titles" detail="EURO 2016 · Nations League 2019 & 2025." />
            <StatCounter value={141} label="International victories" detail="Men’s world record." />
            <StatCounter value={6} label="World Cups" detail="2006—2026." />
            <StatCounter value={10} label="Portugal hat-tricks" detail="Official senior matches." />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="tournaments">
        <div className="container">
          <SectionHeading
            eyebrow="Tournament ledger"
            title="Every major international chapter"
            description="Victories, runs and awards are clearly labelled. Reaching a tournament is not the same as winning it."
            id="tournaments"
          />
          <div className="grid-3">
            {tournaments.map((tournament, index) => (
              <Reveal key={tournament.title} delay={index * 0.035}>
                <article className="card">
                  <span className="card__icon">
                    {tournament.tone === 'gold' ? (
                      <Medal size={20} aria-hidden="true" />
                    ) : tournament.tone === 'record' ? (
                      <ShieldCheck size={20} aria-hidden="true" />
                    ) : (
                      <Flag size={20} aria-hidden="true" />
                    )}
                  </span>
                  <span className="chip" style={{ marginBottom: '1rem' }}>
                    {tournament.result}
                  </span>
                  <h3>{tournament.title}</h3>
                  <p>{tournament.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="captaincy">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Captain and standard</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4.6vw, 3.1rem)', marginTop: '0.8rem' }} id="captaincy">
              From teenager to permanent captain
            </h2>
            <ul className="milestone-list" style={{ marginTop: '1.6rem' }}>
              <li>
                <time>20 Aug 2003</time>
                <div>
                  <strong>Senior debut against Kazakhstan</strong>
                  <p>The first of 234 senior international appearances.</p>
                </div>
              </li>
              <li>
                <time>2008</time>
                <div>
                  <strong>Captaincy era</strong>
                  <p>Ronaldo assumes sustained leadership of Portugal after EURO 2008.</p>
                </div>
              </li>
              <li>
                <time>5 Sep 2024</time>
                <div>
                  <strong>900 senior career goals</strong>
                  <p>A goal against Croatia brings his competitive club and country total to 900.</p>
                </div>
              </li>
              <li>
                <time>5 Nov 2026</time>
                <div>
                  <strong>International retirement</strong>
                  <p>The Portugal chapter closes, with every record permanently accessible.</p>
                </div>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <EditorialImage
              assetId="portugal-action"
              alt="Cristiano Ronaldo during an international match in his later Portugal career."
              ratio="4 / 3"
              objectPosition="50% 25%"
            />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="next-chapter">
        <div className="container card" style={{ display: 'grid', gap: '1.2rem' }}>
          <span className="eyebrow">
            <Globe size={15} aria-hidden="true" /> Continue the story
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.7rem)' }} id="next-chapter">
            Where it began: Sporting CP
          </h2>
          <p className="lede">
            Before the captaincy and the world records, there was one season in Lisbon that set the route to
            Old Trafford.
          </p>
          <Link to="/sporting-cp" className="btn btn--gold" style={{ justifySelf: 'start' }}>
            Open Sporting CP
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
