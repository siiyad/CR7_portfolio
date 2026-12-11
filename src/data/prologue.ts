/**
 * Prologue — Madeira (1985—2002).
 * Only documented biography is used; no invented quotes, no invented matches.
 */
export interface PrologueBeat {
  id: string
  year: string
  place: string
  title: string
  body: string
}

export const prologue = {
  eyebrow: 'Prologue · Madeira',
  title: 'An island, a ball, a way out.',
  lede:
    'Before the stadiums and the numbers, there was Funchal: a volcanic island in the Atlantic, a family home in Santo António, and a child who treated the street as a training ground.',
  closing:
    'At twelve he moved to Lisbon to join Sporting’s academy. The island was behind him. The standard was not yet named.',
}

export const prologueBeats: PrologueBeat[] = [
  {
    id: 'born',
    year: '1985',
    place: 'Funchal, Madeira',
    title: 'Born on the island',
    body:
      'Cristiano Ronaldo dos Santos Aveiro was born on 5 February 1985 in Funchal, the capital of Madeira. He grew up in the Santo António neighbourhood, where football was played in the street long before it was played on grass.',
  },
  {
    id: 'andorinha',
    year: '1995',
    place: 'Andorinha',
    title: 'The first club',
    body:
      'His first organised football came with Andorinha, the small local club his father followed. The game stopped being a pastime and became a structure: training, teams, weekends.',
  },
  {
    id: 'nacional',
    year: '1997',
    place: 'Nacional',
    title: 'Nacional, then the mainland',
    body:
      'A move to Nacional followed, and with it the attention of bigger clubs. At twelve he left Madeira for Lisbon to enter Sporting’s academy — the decisive separation of his childhood.',
  },
  {
    id: 'academy',
    year: '1997—2002',
    place: 'Alcochete / Lisbon',
    title: 'The Sporting academy',
    body:
      'In Lisbon the boy from the island was tested against the best young players in Portugal. He came through the academy into Sporting’s first-team orbit, and by 2002 the senior debut was real.',
  },
  {
    id: 'first-team',
    year: '2002',
    place: 'Lisbon',
    title: 'A first-team season',
    body:
      'Thirty-one senior appearances and five goals in his first Sporting season. A Supertaça winner. A teenager with a number on his back and a mainland audience beginning to understand what the island had produced.',
  },
]
