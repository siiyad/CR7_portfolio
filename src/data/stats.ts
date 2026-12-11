export type StatsCategory = 'overview' | 'goals' | 'international' | 'records' | 'honours'

export interface StatDefinition {
  id: string
  label: string
  value: number
  suffix?: string
  category: StatsCategory
  detail: string
  included: string
  source: string
  sourceUrl: string
  verifiedAt: string
}

export const DATA_SNAPSHOT_DATE = '2026-12-10' as const

/**
 * Verified snapshot: 10 December 2026.
 * Club totals use competitive senior first-team matches. They exclude friendlies
 * and Sporting CP B. The senior total is club matches + senior Portugal matches.
 */
export const careerStats: StatDefinition[] = [
  {
    id: 'total-goals',
    label: 'Senior competitive goals',
    value: 988,
    category: 'overview',
    detail: '842 club goals plus 146 senior Portugal goals.',
    included: 'All senior competitive club and international matches; excludes friendlies for clubs and Sporting CP B.',
    source: 'Reference career statistics compilation',
    sourceUrl: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'total-appearances',
    label: 'Senior competitive appearances',
    value: 1350,
    category: 'overview',
    detail: '1,116 club appearances plus 234 senior international appearances.',
    included: 'All senior competitive matches; no exhibition or B-team appearances.',
    source: 'Reference career statistics compilation',
    sourceUrl: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'club-goals',
    label: 'Club goals',
    value: 842,
    category: 'goals',
    detail: 'Sporting 5 · Manchester United 145 · Real Madrid 450 · Juventus 101 · Al Nassr 141.',
    included: 'Official first-team club competitions, including AFC Arab/Asian and FIFA club competitions.',
    source: 'Reference career statistics compilation',
    sourceUrl: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'club-appearances',
    label: 'Club appearances',
    value: 1116,
    category: 'goals',
    detail: 'Across five senior clubs, including both Manchester United spells.',
    included: 'Official first-team club competitions only.',
    source: 'Reference career statistics compilation',
    sourceUrl: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'international-goals',
    label: 'Portugal goals',
    value: 146,
    category: 'international',
    detail: 'A men’s international world record, from 2003 to November 2026.',
    included: 'All senior international competitive matches and official senior friendlies.',
    source: 'Reference international goals compilation',
    sourceUrl: 'https://en.wikipedia.org/wiki/Cristiano_Ronaldo',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'international-appearances',
    label: 'Portugal appearances',
    value: 234,
    category: 'international',
    detail: 'The men’s world cap record, ending with his November 2026 retirement announcement.',
    included: 'Senior Portugal matches only; youth and Olympic matches are excluded.',
    source: 'Reference international goals compilation',
    sourceUrl: 'https://en.wikipedia.org/wiki/Cristiano_Ronaldo',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'ucl-goals',
    label: 'UEFA Champions League goals',
    value: 140,
    category: 'records',
    detail: 'The competition’s all-time scoring record.',
    included: 'UEFA Champions League proper; qualifying goals are not included.',
    source: 'Reference career statistics compilation',
    sourceUrl: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'ucl-appearances',
    label: 'UEFA Champions League appearances',
    value: 183,
    category: 'records',
    detail: 'Across Manchester United, Real Madrid and Juventus.',
    included: 'UEFA Champions League proper only.',
    source: 'Reference career statistics compilation',
    sourceUrl: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'team-trophies',
    label: 'Team trophies',
    value: 36,
    category: 'honours',
    detail: '31 senior club honours plus five senior Portugal titles.',
    included: 'Official team honours; runner-up finishes are excluded.',
    source: 'Verified honours compilation',
    sourceUrl: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'ballon-dor',
    label: 'Ballons d’Or',
    value: 5,
    category: 'honours',
    detail: '2008, 2013, 2014, 2016 and 2017.',
    included: 'The historical Ballon d’Or award family.',
    source: 'France Football / Ballon d’Or historical record',
    sourceUrl: 'https://en.wikipedia.org/wiki/Ballon_d%27Or',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'golden-shoes',
    label: 'European Golden Shoes',
    value: 4,
    category: 'honours',
    detail: '2007—08, 2010—11, 2013—14 and 2014—15.',
    included: 'The European Sports Media award; shared awards count once per player-season.',
    source: 'European Sports Media reference',
    sourceUrl: 'https://en.wikipedia.org/wiki/European_Golden_Shoe',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'world-cups',
    label: 'FIFA World Cups',
    value: 6,
    category: 'international',
    detail: '2006, 2010, 2014, 2018, 2022 and 2026.',
    included: 'Senior FIFA World Cup final tournaments.',
    source: 'FIFA World Cup record',
    sourceUrl: 'https://www.fifa.com/en/tournaments/mens/worldcup',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
  {
    id: 'international-hat-tricks',
    label: 'Portugal hat-tricks',
    value: 10,
    category: 'records',
    detail: 'A documented senior international milestone.',
    included: 'Matches with three or more goals for senior Portugal in official competitions.',
    source: 'International hat-trick record',
    sourceUrl: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo',
    verifiedAt: DATA_SNAPSHOT_DATE,
  },
]

export interface ClubGoals {
  club: string
  goals: number
  appearances: number
  accent: string
}

export const clubGoals: ClubGoals[] = [
  { club: 'Real Madrid', goals: 450, appearances: 438, accent: '#b28a34' },
  { club: 'Al Nassr', goals: 141, appearances: 165, accent: '#f0c419' },
  { club: 'Manchester United', goals: 145, appearances: 346, accent: '#d32030' },
  { club: 'Juventus', goals: 101, appearances: 134, accent: '#e6e6e6' },
  { club: 'Sporting CP', goals: 5, appearances: 31, accent: '#25a55f' },
]

export const methodologyNotes = [
  {
    title: 'No single assists total is displayed',
    body:
      'Historical assist definitions vary between competitions, scorers and data providers. Showing one career-wide number would imply more precision than the records support. Assist milestones are kept on club pages where a club source is clear.',
  },
  {
    title: 'Hat-tricks are scoped, not extrapolated',
    body:
      'A single all-career hat-trick total is not shown because publishers differ on exhibition matches and abandoned games. The dashboard instead uses the documented milestone of ten senior Portugal hat-tricks.',
  },
  {
    title: 'The 988-goal total is a snapshot',
    body:
      'It is the sum of the verified club and international totals available on 10 December 2026. Al Nassr figures are editable in src/data/chapters and src/data/stats when the season advances.',
  },
  {
    title: 'No incompatible totals are mixed',
    body:
      'Club goals and international goals use one consistent competitive match framework. Sporting CP B appearances are excluded, while official first-team super cups and continental competitions are included.',
  },
]
