import type { ChapterId } from './chapters'

/**
 * Verified video references.
 *
 * Verification rule used during development:
 * - The video ID was read from the official channel RSS feed (channel id below).
 * - The ID was then resolved through YouTube's public oEmbed endpoint, which returned
 *   the same title and author. `scripts/verify-videos.mjs` re-runs that check on demand.
 * No video ID here is guessed.
 */
export interface VerifiedVideo {
  id: string
  youtubeId: string
  title: string
  channel: string
  channelUrl: string
  published: string
  description: string
  context: string
  /** Created by the channel owner; embedding can still be restricted at any time. */
  embedUrl: string
  watchUrl: string
  verifiedAt: string
}

export const verifiedVideos: VerifiedVideo[] = [
  {
    id: 'obrigado-portugal',
    youtubeId: 'BUtBWVaq9gU',
    title: 'OBRIGADO, PORTUGAL',
    channel: 'UR · Cristiano',
    channelUrl: 'https://www.youtube.com/channel/UCtxD0x6AuNNqdXO9Wp5GHew',
    published: '2026-11-05',
    description:
      'The official farewell film published by Cristiano Ronaldo’s own channel on the day he retired from international football.',
    context:
      'Published 5 November 2026. This closes the Portugal chapter — it is not a retirement from club football.',
    embedUrl: 'https://www.youtube-nocookie.com/embed/BUtBWVaq9gU?rel=0',
    watchUrl: 'https://www.youtube.com/watch?v=BUtBWVaq9gU',
    verifiedAt: '2026-12-11',
  },
  {
    id: 'road-to-usa',
    youtubeId: 'qraNaY45PlI',
    title: 'ROAD TO USA 🇵🇹 | United as one',
    channel: 'UR · Cristiano',
    channelUrl: 'https://www.youtube.com/channel/UCtxD0x6AuNNqdXO9Wp5GHew',
    published: '2026-06-12',
    description:
      'Official channel film following the Portugal squad through the 2026 World Cup build-up.',
    context: 'Published 12 June 2026, during the six World Cup summer.',
    embedUrl: 'https://www.youtube-nocookie.com/embed/qraNaY45PlI?rel=0',
    watchUrl: 'https://www.youtube.com/watch?v=qraNaY45PlI',
    verifiedAt: '2026-12-11',
  },
]

export interface ArchiveLink {
  id: string
  chapter: ChapterId
  title: string
  channel: string
  url: string
  description: string
}

/**
 * Official channel destinations (channel handle verified live on 11 December 2026).
 * These open the channel's own search results — no fabricated watch IDs.
 */
export const archiveLinks: ArchiveLink[] = [
  {
    id: 'archive-ur-cristiano',
    chapter: 'portugal',
    title: 'UR · Cristiano',
    channel: 'UR · Cristiano',
    url: 'https://www.youtube.com/@cristiano',
    description: 'The player’s own channel: farewell films, camp diaries and behind-the-scenes access.',
  },
  {
    id: 'archive-uefa',
    chapter: 'portugal',
    title: 'UEFA — Cristiano Ronaldo',
    channel: 'UEFA',
    url: 'https://www.youtube.com/@UEFA/search?query=cristiano%20ronaldo',
    description: 'European Championship and Champions League archive from the competition organiser.',
  },
  {
    id: 'archive-fifa',
    chapter: 'portugal',
    title: 'FIFA — Cristiano Ronaldo',
    channel: 'FIFA',
    url: 'https://www.youtube.com/@FIFA/search?query=cristiano%20ronaldo',
    description: 'World Cup films and tournament archive from FIFA’s official channel.',
  },
  {
    id: 'archive-premier-league',
    chapter: 'manchester-united',
    title: 'Premier League — Cristiano Ronaldo',
    channel: 'Premier League',
    url: 'https://www.youtube.com/@premierleague/search?query=cristiano%20ronaldo',
    description: 'Both Old Trafford spells, told through the league’s official archive.',
  },
  {
    id: 'archive-real-madrid',
    chapter: 'real-madrid',
    title: 'Real Madrid — Cristiano Ronaldo',
    channel: 'Real Madrid',
    url: 'https://www.youtube.com/@realmadrid/search?query=cristiano%20ronaldo',
    description: 'Nine seasons of Madrid goals and European nights on the club’s own channel.',
  },
  {
    id: 'archive-juventus',
    chapter: 'juventus',
    title: 'Juventus — Cristiano Ronaldo',
    channel: 'Juventus',
    url: 'https://www.youtube.com/@juventus/search?query=cristiano%20ronaldo',
    description: 'The Turin chapter in the club’s official archive.',
  },
  {
    id: 'archive-al-nassr',
    chapter: 'al-nassr',
    title: 'Al Nassr — Cristiano Ronaldo',
    channel: 'Al Nassr',
    url: 'https://www.youtube.com/@AlNassr/search?query=cristiano%20ronaldo',
    description: 'The ongoing Saudi chapter on the club’s official channel.',
  },
  {
    id: 'archive-laliga',
    chapter: 'real-madrid',
    title: 'LALIGA — Cristiano Ronaldo',
    channel: 'LALIGA',
    url: 'https://www.youtube.com/@LaLiga/search?query=cristiano%20ronaldo',
    description: 'League-produced El Clásico and Pichichi archive.',
  },
]

export function getArchiveLinksForChapter(chapter: ChapterId): ArchiveLink[] {
  return archiveLinks.filter((link) => link.chapter === chapter)
}

/**
 * Mode A: a locally bundled, muted atmosphere film.
 * It is a slow camera move across a CC BY-SA 4.0 photograph — not match footage,
 * and not a generated likeness. Provenance is repeated on /sources.
 */
export const atmosphereFilm = {
  id: 'atmosphere-film',
  title: 'Atlantic light',
  caption: 'A slow camera move across licensed photography. No match footage is used.',
  mp4: '/media/film-atmosphere.mp4',
  webm: '/media/film-atmosphere.webm',
  poster: '/media/film-atmosphere-poster.jpg',
  durationLabel: '0:15',
  provenance: {
    derivedFrom: 'File:Cristiano Ronaldo 2223.jpg',
    artist: 'YantsImages',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourcePage: 'https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_2223.jpg',
    modifications: 'Cropped to 16:9, slowed to a 15-second camera move, colour-graded, no audio.',
  },
} as const
