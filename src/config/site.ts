/**
 * Single source of truth for the public identity of the site.
 * Everything that needs an absolute URL (SEO, sitemap, Open Graph, README examples)
 * should derive from this file rather than hard-coding a hostname.
 */
export const siteConfig = {
  name: 'CR7 — The Standard',
  shortName: 'CR7',
  brandWord: 'The Standard',
  tagline: 'Madeira to the world.',
  description:
    'A cinematic football documentary on Cristiano Ronaldo — Madeira, Sporting, Manchester United, Real Madrid, Juventus, Al Nassr and Portugal.',
  canonicalOrigin: 'https://siiyad-cristiano-ronaldo.vercel.app',
  creator: {
    name: 'Siyad',
    url: 'https://siiyad.vercel.app/',
  },
  dataSnapshot: '2026-12-10',
  locale: 'en_GB',
  themeColor: '#07090b',
  socialImage: {
    path: '/images/cr7-portugal-og.webp',
    width: 1200,
    height: 630,
    alt: 'Cristiano Ronaldo in a Portugal shirt — CR7, The Standard.',
  },
} as const

export type SiteConfig = typeof siteConfig

/** Build an absolute canonical URL for a route. Always ends in a single slash for `/`. */
export function absoluteUrl(path = '/'): string {
  const normalised = path.startsWith('/') ? path : `/${path}`
  return `${siteConfig.canonicalOrigin}${normalised === '/' ? '/' : normalised}`
}

/** Absolute URL for the shared social preview image. */
export const socialImageUrl = `${siteConfig.canonicalOrigin}${siteConfig.socialImage.path}`

export const seoDefaults = {
  title: `${siteConfig.name} — Cristiano Ronaldo`,
  description: siteConfig.description,
  image: socialImageUrl,
} as const
