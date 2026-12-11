export type SocialPlatform = 'instagram' | 'x' | 'youtube' | 'facebook' | 'tiktok' | 'website'

export interface SocialAccount {
  id: SocialPlatform
  platform: string
  handle: string
  url: string
  description: string
  note: string
}

/**
 * Official public destinations only. No follower counts are shown because they are
 * live platform metrics and would otherwise become stale snapshots.
 */
export const socialAccounts: SocialAccount[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@cristiano',
    url: 'https://www.instagram.com/cristiano/',
    description: 'His principal personal account and the most-followed football profile on the platform.',
    note: 'Official profile',
  },
  {
    id: 'x',
    platform: 'X',
    handle: '@Cristiano',
    url: 'https://x.com/Cristiano',
    description: 'Career announcements, Al Nassr and Portugal updates, and brand posts.',
    note: 'Official profile',
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    handle: '@cristiano',
    url: 'https://www.youtube.com/@cristiano',
    description: 'Documentary and behind-the-scenes content on his official channel.',
    note: 'Official channel',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'Cristiano',
    url: 'https://www.facebook.com/Cristiano',
    description: 'Long-running official page for football and brand announcements.',
    note: 'Official page',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@cristiano',
    url: 'https://www.tiktok.com/@cristiano',
    description: 'Short-form football, training and personal-brand clips.',
    note: 'Official profile',
  },
  {
    id: 'website',
    platform: 'Official website',
    handle: 'cristianoronaldo.com',
    url: 'https://www.cristianoronaldo.com/',
    description: 'His official commercial and career hub, independent of social platforms.',
    note: 'Official destination',
  },
]
