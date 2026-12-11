import { SocialGrid } from '../components/social/SocialGrid'
import { Reveal } from '../components/ui/Reveal'
import { useSeo } from '../hooks/useSeo'

export default function SocialPage() {
  useSeo({
    title: 'Official channels · CR7 — The Legacy',
    description:
      'Cristiano Ronaldo’s verified official social-media destinations, with safe external links and no stale follower snapshots.',
    canonicalPath: '/social',
  })

  return (
    <main className="page-shell" id="main-content">
      <section className="section" style={{ paddingTop: 'calc(var(--header-h) + 3rem)' }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">Verified destinations</span>
            <h1 className="page-title" style={{ marginTop: '0.8rem' }}>
              Official channels
            </h1>
            <p className="lede" style={{ marginTop: '1.4rem' }}>
              Only public accounts and destinations are listed. No follower counts are displayed, because
              platform totals are live metrics and old snapshots would be misleading.
            </p>
          </Reveal>

          <div style={{ marginTop: '2.5rem' }}>
            <SocialGrid />
          </div>

          <p className="source-note">
            External accounts open in a new tab. The official website is included as the independent,
            non-social destination for commercial and career information.
          </p>
        </div>
      </section>
    </main>
  )
}
