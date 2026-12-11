import { PageMasthead } from '../components/layout/PageMasthead'
import { SocialGrid } from '../components/social/SocialGrid'
import { socialAccounts } from '../data/social'
import { useSeo } from '../hooks/useSeo'

export default function SocialPage() {
  useSeo({
    title: 'Official channels · CR7 — The Standard',
    description:
      'Verified official Cristiano Ronaldo channels: Instagram, X, Facebook, YouTube and his official website. No fan accounts, no stale follower counts.',
    canonicalPath: '/social',
  })

  return (
    <main id="main-content" className="page page--archive">
      <PageMasthead
        eyebrow="The archive"
        index="Channels"
        title={
          <>
            Official
            <br />
            <span className="text-serif">channels.</span>
          </>
        }
        lede="Six verified destinations. No fan accounts, no aggregator pages, no hard-coded follower numbers that would be stale before the next deployment."
        meta={
          <>
            <div>
              <strong>{socialAccounts.length}</strong>
              <span>Verified destinations</span>
            </div>
            <div>
              <strong>0</strong>
              <span>Follower snapshots</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Opened at source</span>
            </div>
          </>
        }
      />

      <section className="section section--tight">
        <div className="container">
          <SocialGrid accounts={socialAccounts} />
          <div className="social-foot">
            <p>
              Every link opens in a new tab with <code>rel=&quot;noreferrer noopener external&quot;</code>.
              Accounts were checked against the official destinations on 11 December 2026. Live
              follower counts are deliberately omitted.
            </p>
            <p>
              A verification badge on a social platform is not an editorial endorsement of every post.
              This page is a directory, not an embedded feed.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
