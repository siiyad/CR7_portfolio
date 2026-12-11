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
  accent: string
  accentRgb: string
  layout: 'dark' | 'light' | 'minimal'
  heroMode: HeroMode
  imageAsset: MediaAssetId
  imageAlt: string
  objectPosition: string
  cardLine: string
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
    chapterNumber: '00',
    summary:
      'Six World Cups, three major international trophies and a permanent world record: 146 goals in 234 senior appearances.',
    accent: '#d8b04a',
    accentRgb: '216, 176, 74',
    layout: 'dark',
    heroMode: 'portrait-edge',
    imageAsset: 'portugal-hero',
    imageAlt:
      'Cristiano Ronaldo wearing a Portugal national-team shirt during a senior international match.',
    objectPosition: '50% 22%',
    cardLine: 'The international chapter: 2003—2026',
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
    accent: '#25a55f',
    accentRgb: '37, 165, 95',
    layout: 'dark',
    heroMode: 'artifact',
    imageAsset: 'sporting-museum',
    imageAlt:
      'A historic Cristiano Ronaldo exhibit at the Sporting Clube de Portugal museum in Lisbon.',
    objectPosition: '50% 32%',
    cardLine: 'The origin: Lisbon 2002',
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
    accent: '#d32030',
    accentRgb: '211, 32, 48',
    layout: 'dark',
    heroMode: 'split-red',
    imageAsset: 'united-first',
    imageAlt:
      'Cristiano Ronaldo playing for Manchester United during a first-era match in November 2008.',
    objectPosition: '50% 22%',
    cardLine: 'Two eras at Old Trafford',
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
    accent: '#b28a34',
    accentRgb: '178, 138, 52',
    layout: 'light',
    heroMode: 'royal-light',
    imageAsset: 'real-madrid',
    imageAlt:
      'Cristiano Ronaldo playing for Real Madrid during the club era.',
    objectPosition: '50% 22%',
    cardLine: 'The Madrid galaxy: 450 goals',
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
    accent: '#e6e6e6',
    accentRgb: '230, 230, 230',
    layout: 'minimal',
    heroMode: 'minimal-noir',
    imageAsset: 'juventus',
    imageAlt:
      'Cristiano Ronaldo wearing a Juventus shirt during the 2019–20 season.',
    objectPosition: '50% 16%',
    cardLine: 'Turin discipline',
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
    accent: '#f0c419',
    accentRgb: '240, 196, 25',
    layout: 'dark',
    heroMode: 'desert-action',
    imageAsset: 'al-nassr',
    imageAlt:
      'Cristiano Ronaldo playing for Al Nassr in a 2023 Asian continental competition match.',
    objectPosition: '50% 24%',
    cardLine: 'The current chapter',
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
