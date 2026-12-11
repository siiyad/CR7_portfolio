import type { MediaAssetId } from './media'

export type ChapterId =
  | 'portugal'
  | 'sporting-cp'
  | 'manchester-united'
  | 'real-madrid'
  | 'juventus'
  | 'al-nassr'

export type HeroMode = 'portrait-edge' | 'artifact' | 'split-red' | 'royal-light' | 'minimal-noir' | 'desert-action'

export interface ChapterStat {
  value: string
  label: string
  note?: string
}

/**
 * Each chapter owns an atmospheric surface rather than a loud "theme".
 * `bg` is the page field, `surface` the raised plane, `secondary` the supporting hue.
 */
export interface ChapterPalette {
  bg: string
  surface: string
  ink: string
  muted: string
  line: string
  accent: string
  accentSoft: string
  secondary: string
}

export interface Chapter {
  id: ChapterId
  route: string
  menuLabel: string
  shortLabel: string
  fullName: string
  years: string
  location: string
  chapterNumber: string
  summary: string
  statement: string
  motif: string
  accent: string
  accentRgb: string
  palette: ChapterPalette
  layout: 'dark' | 'light' | 'minimal'
  heroMode: HeroMode
  imageAsset: MediaAssetId
  imageAlt: string
  objectPosition: string
  cardLine: string
  archiveUrl: string
  archiveLabel: string
  stats: ChapterStat[]
}

/**
 * Senior-club and Portugal figures are a verified snapshot for 10 December 2026.
 * They use competitive senior first-team matches; Sporting CP B is excluded.
 */
export const chapters: Chapter[] = [
  {
    id: 'portugal',
    route: '/portugal',
    menuLabel: 'Portugal',
    shortLabel: 'Portugal',
    fullName: 'Portugal National Team',
    years: '2003—2026',
    location: 'International',
    chapterNumber: '06',
    summary:
      'Six World Cups, three major international trophies and a permanent world record: 146 goals in 234 senior appearances.',
    statement: 'Twenty-three years in red and green.',
    motif: 'Atlantic pine · burgundy noir · vintage gold',
    accent: '#d8b04a',
    accentRgb: '216, 176, 74',
    palette: {
      bg: '#0b0908',
      surface: '#151010',
      ink: '#f6efe4',
      muted: 'rgba(246, 239, 228, 0.64)',
      line: 'rgba(246, 239, 228, 0.14)',
      accent: '#d8b04a',
      accentSoft: 'rgba(216, 176, 74, 0.16)',
      secondary: '#1c4a38',
    },
    layout: 'dark',
    heroMode: 'portrait-edge',
    imageAsset: 'portugal-hero',
    imageAlt:
      'Cristiano Ronaldo wearing a Portugal national-team shirt during a senior international match.',
    objectPosition: '50% 22%',
    cardLine: 'The international chapter: 2003—2026',
    archiveUrl: 'https://www.youtube.com/@UEFA/search?query=cristiano%20ronaldo%20portugal',
    archiveLabel: 'Search UEFA’s official Portugal archive',
    stats: [
      { value: '234', label: 'Senior caps', note: 'World record for a male player' },
      { value: '146', label: 'International goals', note: 'World record for a male player' },
      { value: '3', label: 'Major titles', note: 'EURO 2016 · Nations League 2019 & 2025' },
      { value: '6', label: 'World Cups', note: '2006—2026' },
    ],
  },
  {
    id: 'sporting-cp',
    route: '/sporting-cp',
    menuLabel: 'Sporting',
    shortLabel: 'Sporting',
    fullName: 'Sporting Clube de Portugal',
    years: '2002—2003',
    location: 'Lisbon, Portugal',
    chapterNumber: '01',
    summary:
      'From the academy to the first team in one extraordinary season. The beginning of the CR7 story.',
    statement: 'The academy gate opens.',
    motif: 'Lisbon emerald · forest charcoal · off-white cream',
    accent: '#25a55f',
    accentRgb: '37, 165, 95',
    palette: {
      bg: '#07100c',
      surface: '#0d1a14',
      ink: '#f1efe4',
      muted: 'rgba(241, 239, 228, 0.62)',
      line: 'rgba(241, 239, 228, 0.13)',
      accent: '#3fae74',
      accentSoft: 'rgba(63, 174, 116, 0.15)',
      secondary: '#b9c7b4',
    },
    layout: 'dark',
    heroMode: 'artifact',
    imageAsset: 'sporting-museum',
    imageAlt:
      'A historic Cristiano Ronaldo exhibit at the Sporting Clube de Portugal museum in Lisbon.',
    objectPosition: '50% 32%',
    cardLine: 'The origin: Lisbon 2002',
    archiveUrl: 'https://www.youtube.com/@premierleague/search?query=cristiano%20ronaldo%20sporting',
    archiveLabel: 'Search the official archive for the 2003 friendly',
    stats: [
      { value: '31', label: 'Senior appearances', note: 'All senior competitions' },
      { value: '5', label: 'Senior goals', note: 'Two on his league home debut' },
      { value: '1', label: 'Trophy', note: 'Supertaça Cândido de Oliveira, 2002' },
      { value: '2003', label: 'Departure', note: 'Signed by Manchester United' },
    ],
  },
  {
    id: 'manchester-united',
    route: '/manchester-united',
    menuLabel: 'Man United',
    shortLabel: 'United',
    fullName: 'Manchester United',
    years: '2003—2009 · 2021—2022',
    location: 'Manchester, England',
    chapterNumber: '02',
    summary:
      'Two eras at Old Trafford: the teenager who became a global superstar, and the record return home.',
    statement: 'Old Trafford, twice.',
    motif: 'Midnight soot · heritage crimson · burnished silver',
    accent: '#d32030',
    accentRgb: '211, 32, 48',
    palette: {
      bg: '#0c0708',
      surface: '#171011',
      ink: '#f7f0e8',
      muted: 'rgba(247, 240, 232, 0.64)',
      line: 'rgba(247, 240, 232, 0.14)',
      accent: '#d32030',
      accentSoft: 'rgba(211, 32, 48, 0.17)',
      secondary: '#b8b2a8',
    },
    layout: 'dark',
    heroMode: 'split-red',
    imageAsset: 'united-first',
    imageAlt:
      'Cristiano Ronaldo playing for Manchester United during a first-era match in November 2008.',
    objectPosition: '50% 22%',
    cardLine: 'Two eras at Old Trafford',
    archiveUrl: 'https://www.youtube.com/@premierleague/search?query=cristiano%20ronaldo%20manchester%20united',
    archiveLabel: 'Search the Premier League archive',
    stats: [
      { value: '346', label: 'Combined appearances', note: 'Both senior spells' },
      { value: '145', label: 'Combined goals', note: 'All senior competitions' },
      { value: '9', label: 'Major team trophies', note: 'Three Premier League titles and the Champions League' },
      { value: '1', label: 'Ballon d’Or', note: '2008' },
    ],
  },
  {
    id: 'real-madrid',
    route: '/real-madrid',
    menuLabel: 'Real Madrid',
    shortLabel: 'Madrid',
    fullName: 'Real Madrid CF',
    years: '2009—2018',
    location: 'Madrid, Spain',
    chapterNumber: '03',
    summary:
      'Nine seasons, 450 goals, four Champions League titles and a permanent standard of ruthless consistency.',
    statement: 'The Bernabéu found its number nine.',
    motif: 'Royal midnight · alabaster light · restrained gold',
    accent: '#b28a34',
    accentRgb: '178, 138, 52',
    palette: {
      bg: '#070b16',
      surface: '#0e1524',
      ink: '#f6f2e8',
      muted: 'rgba(246, 242, 232, 0.63)',
      line: 'rgba(246, 242, 232, 0.15)',
      accent: '#c9a227',
      accentSoft: 'rgba(201, 162, 39, 0.16)',
      secondary: '#8fa6cf',
    },
    layout: 'light',
    heroMode: 'royal-light',
    imageAsset: 'real-madrid',
    imageAlt:
      'Cristiano Ronaldo playing for Real Madrid during the club era.',
    objectPosition: '50% 22%',
    cardLine: 'The Madrid galaxy: 450 goals',
    archiveUrl: 'https://www.youtube.com/@realmadrid/search?query=cristiano%20ronaldo',
    archiveLabel: 'Search Real Madrid’s official archive',
    stats: [
      { value: '438', label: 'Official appearances', note: 'Nine seasons' },
      { value: '450', label: 'Official goals', note: 'A club record at departure' },
      { value: '4', label: 'Champions League titles', note: '2014 · 2016 · 2017 · 2018' },
      { value: '16', label: 'Major team trophies', note: 'With Real Madrid' },
    ],
  },
  {
    id: 'juventus',
    route: '/juventus',
    menuLabel: 'Juventus',
    shortLabel: 'Juve',
    fullName: 'Juventus FC',
    years: '2018—2021',
    location: 'Turin, Italy',
    chapterNumber: '04',
    summary:
      'A black-and-white chapter built on control and finishing: two Serie A titles and 101 Juventus goals.',
    statement: 'Turin, in black and white.',
    motif: 'Architectural noir · crisp ivory · subtle bronze',
    accent: '#e6e6e6',
    accentRgb: '230, 230, 230',
    palette: {
      bg: '#0a0a0b',
      surface: '#141415',
      ink: '#f2f2ee',
      muted: 'rgba(242, 242, 238, 0.6)',
      line: 'rgba(242, 242, 238, 0.14)',
      accent: '#d6d6d2',
      accentSoft: 'rgba(214, 214, 210, 0.12)',
      secondary: '#9a7b4f',
    },
    layout: 'minimal',
    heroMode: 'minimal-noir',
    imageAsset: 'juventus',
    imageAlt:
      'Cristiano Ronaldo wearing a Juventus shirt during the 2019–20 season.',
    objectPosition: '50% 16%',
    cardLine: 'Turin discipline',
    archiveUrl: 'https://www.youtube.com/@juventus/search?query=cristiano%20ronaldo',
    archiveLabel: 'Search Juventus’s official archive',
    stats: [
      { value: '134', label: 'Official appearances', note: 'Three seasons plus one match' },
      { value: '101', label: 'Official goals', note: 'Across all senior competitions' },
      { value: '5', label: 'Major team trophies', note: 'Two Serie A titles and the Coppa Italia' },
      { value: '37', label: 'Goals in 2019—20', note: 'A Juventus-era career high' },
    ],
  },
  {
    id: 'al-nassr',
    route: '/al-nassr',
    menuLabel: 'Al Nassr',
    shortLabel: 'Al Nassr',
    fullName: 'Al Nassr FC',
    years: '2023—present',
    location: 'Riyadh, Saudi Arabia',
    chapterNumber: '05',
    summary:
      'The current chapter: a club-record scoring run in Saudi Arabia, a 2025—26 league title and a contract to 2027.',
    statement: 'The chapter still being written.',
    motif: 'Desert night · Riyadh amber · deep royal blue',
    accent: '#f0c419',
    accentRgb: '240, 196, 25',
    palette: {
      bg: '#100d09',
      surface: '#1a1510',
      ink: '#f7f1e6',
      muted: 'rgba(247, 241, 230, 0.64)',
      line: 'rgba(247, 241, 230, 0.14)',
      accent: '#e6b93c',
      accentSoft: 'rgba(230, 185, 60, 0.16)',
      secondary: '#22458f',
    },
    layout: 'dark',
    heroMode: 'desert-action',
    imageAsset: 'al-nassr',
    imageAlt:
      'Cristiano Ronaldo playing for Al Nassr in a 2023 Asian continental competition match.',
    objectPosition: '50% 24%',
    cardLine: 'The current chapter',
    archiveUrl: 'https://www.youtube.com/@AlNassr/search?query=cristiano%20ronaldo',
    archiveLabel: 'Search Al Nassr’s official archive',
    stats: [
      { value: '165', label: 'Al Nassr appearances', note: 'Verified 10 December 2026' },
      { value: '141', label: 'Al Nassr goals', note: 'All senior club competitions' },
      { value: '2', label: 'Titles with Al Nassr', note: 'Saudi Pro League 2025—26 · Arab Club Champions Cup 2023' },
      { value: '2027', label: 'Contract horizon', note: 'Extension signed in June 2025' },
    ],
  },
]

export const chapterMap = Object.fromEntries(chapters.map((chapter) => [chapter.id, chapter])) as Record<
  ChapterId,
  Chapter
>

export const careerRoutes = chapters.map((chapter) => ({
  route: chapter.route,
  label: chapter.menuLabel,
  id: chapter.id,
}))

/** Chronological reading order for the documentary. Portugal closes the film. */
export const chronologicalChapters: Chapter[] = [
  chapterMap['sporting-cp'],
  chapterMap['manchester-united'],
  chapterMap['real-madrid'],
  chapterMap['juventus'],
  chapterMap['al-nassr'],
  chapterMap['portugal'],
]

export function getNextChapter(id: ChapterId): Chapter {
  const index = chronologicalChapters.findIndex((chapter) => chapter.id === id)
  return chronologicalChapters[(index + 1) % chronologicalChapters.length]
}

export function getPreviousChapter(id: ChapterId): Chapter {
  const index = chronologicalChapters.findIndex((chapter) => chapter.id === id)
  return chronologicalChapters[(index - 1 + chronologicalChapters.length) % chronologicalChapters.length]
}
