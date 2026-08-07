import { describe, it, expect } from 'vitest'
import { planDayCap, daysSinceJoin, unlockedDayCount } from '../lib/dayGating'
import type { UserProfile } from '../types'

function makeProfile(overrides: Partial<UserProfile>): UserProfile {
  return {
    name: 'Test',
    email: 't@example.com',
    age: 14,
    gender: 'эрэгтэй',
    height: 150,
    weight: 40,
    goal: '',
    avatarSeed: 't',
    avatar: {
      skinTone: '#fff',
      hairStyle: 'short',
      hairColor: '#000',
      eyeStyle: 'happy',
      mouthStyle: 'smile',
      outfitColor: '#000',
      accessory: 'none',
      bgColor: '#fff',
    },
    level: 1,
    exp: 0,
    expToNext: 200,
    streak: 0,
    isPremium: false,
    planMonths: null,
    trialActive: false,
    trialEndsAt: null,
    joinedAt: new Date().toISOString(),
    onboardingSeen: false,
    ...overrides,
  }
}

describe('planDayCap', () => {
  it('returns 30 days for a 1-month plan', () => {
    expect(planDayCap(makeProfile({ planMonths: 1 }))).toBe(30)
  })
  it('returns 90 days for a 3-month plan', () => {
    expect(planDayCap(makeProfile({ planMonths: 3 }))).toBe(90)
  })
  it('returns 180 days for a 6-month plan', () => {
    expect(planDayCap(makeProfile({ planMonths: 6 }))).toBe(180)
  })
  it('returns 365 days for a 12-month plan', () => {
    expect(planDayCap(makeProfile({ planMonths: 12 }))).toBe(365)
  })
  it('returns 7 days for an active trial with no plan', () => {
    expect(planDayCap(makeProfile({ planMonths: null, trialActive: true }))).toBe(7)
  })
  it('returns 3 days for no plan and no trial (free preview)', () => {
    expect(planDayCap(makeProfile({ planMonths: null, trialActive: false }))).toBe(3)
  })
})

describe('daysSinceJoin', () => {
  it('returns 0 for someone who joined today', () => {
    expect(daysSinceJoin(new Date().toISOString())).toBe(0)
  })
  it('returns 5 for someone who joined 5 days ago', () => {
    const fiveDaysAgo = new Date()
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5)
    expect(daysSinceJoin(fiveDaysAgo.toISOString())).toBe(5)
  })
  it('never returns a negative number', () => {
    const future = new Date()
    future.setDate(future.getDate() + 5)
    expect(daysSinceJoin(future.toISOString())).toBe(0)
  })
})

describe('unlockedDayCount', () => {
  it('unlocks exactly 1 day on the join day itself', () => {
    const profile = makeProfile({ planMonths: 1, joinedAt: new Date().toISOString() })
    expect(unlockedDayCount(profile, 30)).toBe(1)
  })
  it('never exceeds the plan cap even if many days have passed', () => {
    const longAgo = new Date()
    longAgo.setDate(longAgo.getDate() - 500)
    const profile = makeProfile({ planMonths: 1, joinedAt: longAgo.toISOString() })
    expect(unlockedDayCount(profile, 365)).toBe(30)
  })
  it('never exceeds the total number of days available in the data set', () => {
    const longAgo = new Date()
    longAgo.setDate(longAgo.getDate() - 500)
    const profile = makeProfile({ planMonths: 12, joinedAt: longAgo.toISOString() })
    expect(unlockedDayCount(profile, 10)).toBe(10)
  })
})
