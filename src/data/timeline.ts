import type { ChapterId } from './chapters'

export type TimelineCategory = 'clubs' | 'portugal' | 'awards' | 'records'

export interface TimelineEvent {
  id: string
  date: string
  year: number
  category: TimelineCategory
  chapter: ChapterId | null
  title: string
  description: string
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'born-funchal',
    date: '5 February 1985',
    year: 1985,
    category: 'clubs',
    chapter: null,
    title: 'Born in Funchal',
    description:
      'Cristiano Ronaldo dos Santos Aveiro is born on the island of Madeira and grows up in the Santo António neighbourhood.',
  },
  {
    id: 'andorinha',
    date: '1995',
    year: 1995,
    category: 'clubs',
    chapter: null,
    title: 'First organised football',
    description:
      'Andorinha becomes his first youth club, the start of a structured path through Madeiran football.',
  },
  {
    id: 'lisbon-move',
    date: '1997',
    year: 1997,
    category: 'clubs',
    chapter: null,
    title: 'A twelve-year-old moves to Lisbon',
    description:
      'After Nacional, he leaves Madeira to join Sporting’s academy — the decisive move from island football to the mainland.',
  },
  {
    id: 'sporting-debut',
    date: '14 August 2002',
    year: 2002,
    category: 'clubs',
    chapter: 'sporting-cp',
    title: 'Senior debut for Sporting CP',
    description:
      'Ronaldo enters as a substitute against Inter Milan in a UEFA Champions League qualifying tie, aged 17.',
  },
  {
    id: 'sporting-first-goals',
    date: '7 October 2002',
    year: 2002,
    category: 'records',
    chapter: 'sporting-cp',
    title: 'Two goals on league home debut',
    description:
      'A brace against Moreirense announces the teenager’s explosive Primeira Liga arrival.',
  },
  {
    id: 'united-transfer',
    date: '12 August 2003',
    year: 2003,
    category: 'clubs',
    chapter: 'manchester-united',
    title: 'Sporting to Manchester United',
    description:
      'After a famous friendly against United, Alex Ferguson moves quickly to sign the 18-year-old winger.',
  },
  {
    id: 'united-debut',
    date: '16 August 2003',
    year: 2003,
    category: 'clubs',
    chapter: 'manchester-united',
    title: 'Old Trafford debut',
    description:
      'Ronaldo comes on against Bolton Wanderers and immediately changes the rhythm of the match.',
  },
  {
    id: 'portugal-debut',
    date: '20 August 2003',
    year: 2003,
    category: 'portugal',
    chapter: 'portugal',
    title: 'Portugal debut',
    description:
      'A senior international debut against Kazakhstan begins a 23-year Portugal career.',
  },
  {
    id: 'euro-2004-final',
    date: '4 July 2004',
    year: 2004,
    category: 'portugal',
    chapter: 'portugal',
    title: 'EURO 2004 final',
    description:
      'Portugal reach the final at home; Greece win it, but the tournament introduces Ronaldo to the world stage.',
  },
  {
    id: 'first-pl-title',
    date: 'May 2007',
    year: 2007,
    category: 'clubs',
    chapter: 'manchester-united',
    title: 'First Premier League title',
    description:
      'United reclaim the English crown with Ronaldo central to their attacking transformation.',
  },
  {
    id: 'moscow-2008',
    date: '21 May 2008',
    year: 2008,
    category: 'clubs',
    chapter: 'manchester-united',
    title: 'Champions League triumph',
    description:
      'Ronaldo scores in the Moscow final; United beat Chelsea on penalties for their third European Cup.',
  },
  {
    id: 'ballon-dor-2008',
    date: '2 December 2008',
    year: 2008,
    category: 'awards',
    chapter: 'manchester-united',
    title: 'First Ballon d’Or',
    description:
      'A 42-goal season and the Champions League title bring football’s premier individual award to Old Trafford.',
  },
  {
    id: 'madrid-transfer',
    date: '11 June 2009',
    year: 2009,
    category: 'clubs',
    chapter: 'real-madrid',
    title: 'World-record move to Real Madrid',
    description:
      'Manchester United accept an £80 million offer; Ronaldo joins the club that will define his prime.',
  },
  {
    id: 'copa-2011',
    date: '20 April 2011',
    year: 2011,
    category: 'clubs',
    chapter: 'real-madrid',
    title: 'Copa del Rey winner',
    description:
      'Madrid beat Barcelona in Valencia; Ronaldo’s extra-time header decides the final.',
  },
  {
    id: 'la-liga-2012',
    date: '2 May 2012',
    year: 2012,
    category: 'clubs',
    chapter: 'real-madrid',
    title: 'La Liga title',
    description:
      'Madrid win the league with 100 points, ending a Barcelona cycle and powering Ronaldo’s 46-goal league season.',
  },
  {
    id: 'la-decima',
    date: '24 May 2014',
    year: 2014,
    category: 'clubs',
    chapter: 'real-madrid',
    title: 'La Décima',
    description:
      'Real Madrid win their tenth European Cup. Ronaldo scores a penalty in the 4—1 final win over Atlético.',
  },
  {
    id: 'euro-2016',
    date: '10 July 2016',
    year: 2016,
    category: 'portugal',
    chapter: 'portugal',
    title: 'EURO 2016 champion',
    description:
      'Portugal beat France in Paris. Ronaldo’s leadership on the touchline after injury becomes an enduring image.',
  },
  {
    id: 'milan-2016',
    date: '28 May 2016',
    year: 2016,
    category: 'clubs',
    chapter: 'real-madrid',
    title: 'Champions League in Milan',
    description:
      'Ronaldo scores the decisive penalty as Madrid win the second of three consecutive European titles.',
  },
  {
    id: 'cardiff-2017',
    date: '3 June 2017',
    year: 2017,
    category: 'clubs',
    chapter: 'real-madrid',
    title: 'Cardiff masterclass',
    description:
      'Two goals against Juventus deliver the Champions League and cap a extraordinary 2016—17 campaign.',
  },
  {
    id: 'kyiv-2018',
    date: '26 May 2018',
    year: 2018,
    category: 'clubs',
    chapter: 'real-madrid',
    title: 'Three consecutive Champions League titles',
    description:
      'Madrid beat Liverpool in Kyiv to complete a European three-peat no modern side had matched.',
  },
  {
    id: 'juventus-transfer',
    date: '10 July 2018',
    year: 2018,
    category: 'clubs',
    chapter: 'juventus',
    title: 'Juventus chapter begins',
    description:
      'Madrid confirm the transfer to Turin, sending Ronaldo to Serie A after nine seasons in Spain.',
  },
  {
    id: 'nations-league-2019',
    date: '9 June 2019',
    year: 2019,
    category: 'portugal',
    chapter: 'portugal',
    title: 'First Nations League title',
    description:
      'Portugal beat the Netherlands in Porto to win the inaugural UEFA Nations League Finals.',
  },
  {
    id: 'united-return',
    date: '27 August 2021',
    year: 2021,
    category: 'clubs',
    chapter: 'manchester-united',
    title: 'Manchester United return',
    description:
      'Old Trafford brings Ronaldo home from Juventus for his second spell in red.',
  },
  {
    id: 'world-cup-record-2022',
    date: '24 November 2022',
    year: 2022,
    category: 'records',
    chapter: 'portugal',
    title: 'Scored in five World Cups',
    description:
      'A penalty against Ghana makes Ronaldo the first male player to score in five World Cups.',
  },
  {
    id: 'al-nassr-transfer',
    date: '30 December 2022',
    year: 2022,
    category: 'clubs',
    chapter: 'al-nassr',
    title: 'Al Nassr signing',
    description:
      'Ronaldo signs for Al Nassr, opening a new era in Saudi football.',
  },
  {
    id: 'goal-900',
    date: '5 September 2024',
    year: 2024,
    category: 'records',
    chapter: 'portugal',
    title: '900 senior career goals',
    description:
      'A goal against Croatia moves Ronaldo to 900 competitive senior career goals for club and country.',
  },
  {
    id: 'nations-league-2025',
    date: '8 June 2025',
    year: 2025,
    category: 'portugal',
    chapter: 'portugal',
    title: 'Second Nations League title',
    description:
      'Portugal beat Spain on penalties after a 2—2 final; Ronaldo had scored in the earlier knockout round.',
  },
  {
    id: 'al-nassr-extension',
    date: '26 June 2025',
    year: 2025,
    category: 'clubs',
    chapter: 'al-nassr',
    title: 'Al Nassr extension',
    description:
      'Ronaldo signs a contract extension with Al Nassr through 2027.',
  },
  {
    id: 'saudi-title',
    date: 'May 2026',
    year: 2026,
    category: 'clubs',
    chapter: 'al-nassr',
    title: 'Saudi Pro League champion',
    description:
      'Al Nassr win the 2025—26 Saudi Pro League title, the club’s first league championship of Ronaldo’s era.',
  },
  {
    id: 'sixth-world-cup',
    date: 'June—July 2026',
    year: 2026,
    category: 'portugal',
    chapter: 'portugal',
    title: 'Sixth FIFA World Cup',
    description:
      'Ronaldo plays at a sixth World Cup in North America, scoring three goals in five appearances.',
  },
  {
    id: 'portugal-retirement',
    date: '5 November 2026',
    year: 2026,
    category: 'portugal',
    chapter: 'portugal',
    title: 'Portugal retirement',
    description:
      'After 234 caps and 146 international goals, Ronaldo announces his retirement from international football.',
  },
]

export const timelineCategories: Array<{ id: TimelineCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All events' },
  { id: 'clubs', label: 'Clubs' },
  { id: 'portugal', label: 'Portugal' },
  { id: 'awards', label: 'Awards' },
  { id: 'records', label: 'Records' },
]
