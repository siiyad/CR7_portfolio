import { ArrowUpRight, Facebook, Globe, Instagram, Youtube } from 'lucide-react'
import { socialAccounts, type SocialPlatform } from '../../data/social'

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-5-6.5L6.1 22H3l7.3-8.4L2 2h6.4l4.6 6.1L18.9 2Zm-1.1 18h1.7L7.4 3.8H5.6L17.8 20Z" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M16.6 5.82A5.5 5.5 0 0 0 15.2 2H12v14.1a2.9 2.9 0 1 1-2.9-2.9c.2 0 .4 0 .6.06V9.98a6.2 6.2 0 0 0-.6-.03A6.16 6.16 0 1 0 15.2 16.1V8.64a8.76 8.76 0 0 0 5 1.56V7.05a5.51 5.51 0 0 1-3.6-1.23Z" />
    </svg>
  )
}

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case 'instagram':
      return <Instagram size={18} aria-hidden="true" />
    case 'x':
      return <XIcon />
    case 'youtube':
      return <Youtube size={18} aria-hidden="true" />
    case 'facebook':
      return <Facebook size={18} aria-hidden="true" />
    case 'tiktok':
      return <TikTokIcon />
    default:
      return <Globe size={18} aria-hidden="true" />
  }
}

export function SocialGrid() {
  return (
    <div className="social-grid">
      {socialAccounts.map((account) => (
        <a
          key={account.id}
          className="social-card"
          href={account.url}
          target="_blank"
          rel="noreferrer noopener external"
        >
          <div className="social-card__head">
            <span className="social-card__icon">
              <SocialIcon platform={account.id} />
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </div>
          <div>
            <span className="eyebrow" style={{ fontSize: '0.72rem' }}>
              {account.note}
            </span>
            <h3>{account.platform}</h3>
            <p style={{ marginTop: '0.45rem' }}>{account.description}</p>
            <span className="social-card__url">{account.url}</span>
          </div>
        </a>
      ))}
    </div>
  )
}
