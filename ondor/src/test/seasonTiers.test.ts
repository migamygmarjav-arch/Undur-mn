import { describe, it, expect } from 'vitest'
import { seasonTiers, currentSeasonTier, nextSeasonTier } from '../data/seasonTiers'

describe('currentSeasonTier', () => {
  it('returns the first tier (Эхлэгч) at 0 EXP', () => {
    expect(currentSeasonTier(0).tier).toBe(1)
  })
  it('returns a higher tier as EXP increases', () => {
    const low = currentSeasonTier(50)
    const high = currentSeasonTier(2000)
    expect(high.tier).toBeGreaterThan(low.tier)
  })
  it('never returns a tier requiring more EXP than the user has', () => {
    for (const exp of [0, 100, 400, 1000, 5000]) {
      const tier = currentSeasonTier(exp)
      expect(tier.expRequired).toBeLessThanOrEqual(exp)
    }
  })
  it('reaches the final tier at a very high EXP value', () => {
    const maxTier = seasonTiers[seasonTiers.length - 1]
    expect(currentSeasonTier(999999).tier).toBe(maxTier.tier)
  })
})

describe('nextSeasonTier', () => {
  it('returns the second tier when at 0 EXP', () => {
    expect(nextSeasonTier(0)?.tier).toBe(2)
  })
  it('returns null once the highest tier is reached', () => {
    expect(nextSeasonTier(999999)).toBeNull()
  })
})
