import { ArrowUpRight, Facebook, Globe2, Instagram, Music2, Youtube } from 'lucide-react'
import type { SocialAccount } from '../../data/social'

const icons = {
  instagram: Instagram,
  x: null,
  youtube: Youtube,
  facebook: Facebook,
  tiktok: Music2,
  website: Globe2,
} as const

export function SocialGrid({ accounts }: { accounts: SocialAccount[] }) {
  return (
    <div className="social-grid">
      {accounts.map((account) => {
        const Icon = icons[account.id]
        return (
          <a
            key={account.id}
            className={`social-card social-card--${account.id}`}
            href={account.url}
            target="_blank"
            rel="noreferrer noopener external"
          >
            <div className="social-card__top">
              <span className="social-card__icon" aria-hidden="true">
                {Icon ? <Icon size={20} /> : <span className="social-card__x">X</span>}
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </div>
            <span className="social-card__platform">{account.platform}</span>
            <span className="social-card__handle">{account.handle}</span>
            <p>{account.description}</p>
            <span className="social-card__note">{account.note}</span>
          </a>
        )
      })}
    </div>
  )
}
