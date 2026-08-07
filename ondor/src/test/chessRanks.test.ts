import { describe, it, expect } from 'vitest'
import { rankForLevel, rankUnlockExp, chessRanks, TOTAL_CHESS_LEVELS, LEVELS_PER_RANK } from '../data/chessRanks'

describe('chessRanks data', () => {
  it('has exactly 9 ranks (one per planet)', () => {
    expect(chessRanks).toHaveLength(9)
  })
  it('has 10 levels per rank, totalling 90 levels', () => {
    expect(LEVELS_PER_RANK).toBe(10)
    expect(TOTAL_CHESS_LEVELS).toBe(90)
  })
})

describe('rankForLevel', () => {
  it('returns rank 1 (Novice) for level 1', () => {
    expect(rankForLevel(1).rank).toBe(1)
    expect(rankForLevel(1).name).toBe('Novice')
  })
  it('returns rank 1 for level 10 (last level of rank 1)', () => {
    expect(rankForLevel(10).rank).toBe(1)
  })
  it('returns rank 2 (Rookie) for level 11 (first level of rank 2)', () => {
    expect(rankForLevel(11).rank).toBe(2)
  })
  it('returns rank 9 (Legend) for level 90', () => {
    expect(rankForLevel(90).rank).toBe(9)
    expect(rankForLevel(90).name).toBe('Legend')
  })
  it('clamps to rank 9 for levels beyond 90', () => {
    expect(rankForLevel(150).rank).toBe(9)
  })
  it('clamps to rank 1 for levels below 1', () => {
    expect(rankForLevel(0).rank).toBe(1)
  })
})

describe('rankUnlockExp', () => {
  it('gives more EXP for higher (closer to the sun) ranks', () => {
    expect(rankUnlockExp(9)).toBeGreaterThan(rankUnlockExp(1))
  })
  it('scales linearly with rank (rank * 15)', () => {
    expect(rankUnlockExp(1)).toBe(15)
    expect(rankUnlockExp(9)).toBe(135)
  })
})
