import { describe, expect, it } from 'vitest'
import { chapters, careerRoutes, chapterMap } from './chapters'
import { allAchievements, sumTrophyCount, teamAchievements, individualAchievements } from './achievements'
import { careerStats, clubGoals, DATA_SNAPSHOT_DATE } from './stats'
import { timelineEvents } from './timeline'
import { socialAccounts } from './social'
import { getMediaAsset } from './media'

describe('career chapters', () => {
  it('exposes every required route exactly once', () => {
    expect(careerRoutes.map((route) => route.route)).toEqual([
      '/portugal',
      '/sporting-cp',
      '/manchester-united',
      '/real-madrid',
      '/juventus',
      '/al-nassr',
    ])
    expect(chapters).toHaveLength(6)
  })

  it('gives every chapter a unique accent, image and complete statistics', () => {
    expect(new Set(chapters.map((chapter) => chapter.accent)).size).toBe(6)
    for (const chapter of chapters) {
      expect(chapter.stats).toHaveLength(4)
      expect(() => getMediaAsset(chapter.imageAsset)).not.toThrow()
    }
  })
})

describe('achievements', () => {
  it('sums to the verified 36 team trophies', () => {
    expect(sumTrophyCount(teamAchievements)).toBe(36)
    expect(teamAchievements).toHaveLength(20)
  })

  it('never double-counts individuals into the team total', () => {
    expect(sumTrophyCount(individualAchievements)).toBeGreaterThan(0)
    expect(sumTrophyCount(allAchievements.filter((item) => item.category !== 'individual'))).toBe(36)
    expect(allAchievements.every((achievement) => achievement.years.length > 0)).toBe(true)
  })
})

describe('statistics', () => {
  it('uses the documented 10 December 2026 snapshot', () => {
    expect(DATA_SNAPSHOT_DATE).toBe('2026-12-10')
    expect(careerStats.every((stat) => stat.verifiedAt === DATA_SNAPSHOT_DATE)).toBe(true)
  })

  it('keeps club goals, Portugal goals and senior totals consistent', () => {
    const clubGoalTotal = clubGoals.reduce((total, club) => total + club.goals, 0)
    const portugal = careerStats.find((stat) => stat.id === 'international-goals')
    const clubTotal = careerStats.find((stat) => stat.id === 'club-goals')
    const careerTotal = careerStats.find((stat) => stat.id === 'total-goals')

    expect(clubGoalTotal).toBe(842)
    expect(clubTotal?.value).toBe(842)
    expect(portugal?.value).toBe(146)
    expect(careerTotal?.value).toBe(clubTotal!.value + portugal!.value)
  })
})

describe('timeline and social data', () => {
  it('ends with the verified Portugal retirement and includes the current chapter', () => {
    expect(timelineEvents.some((event) => event.id === 'portugal-retirement' && event.year === 2026)).toBe(true)
    expect(timelineEvents.some((event) => event.chapter === 'al-nassr' && event.year === 2026)).toBe(true)
  })

  it('uses safe official social destinations without follower snapshots', () => {
    expect(socialAccounts.every((account) => account.url.startsWith('https://'))).toBe(true)
    expect(socialAccounts.every((account) => !account.note.includes('followers'))).toBe(true)
    expect(new Set(socialAccounts.map((account) => account.url)).size).toBe(socialAccounts.length)
  })
})

describe('media provenance', () => {
  it('stores an artist, source page and license for every chapter asset', () => {
    for (const chapter of chapters) {
      const asset = getMediaAsset(chapter.imageAsset)
      expect(asset.artist).not.toBe('')
      expect(asset.sourcePage).toMatch(/^https:\/\/commons\.wikimedia\.org\//)
      expect(asset.license).toMatch(/^CC /)
      expect(asset.variants['640']).toBeDefined()
      expect(asset.variants['1280']).toBeDefined()
    }
  })

  it('maps Manchester United pages through typed chapter data', () => {
    expect(chapterMap['manchester-united'].years).toContain('2021—2022')
  })
})
