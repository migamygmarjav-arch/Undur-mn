export interface ChessRank {
  rank: number // 1-9
  name: string
  emoji: string
  levelsFrom: number
  levelsTo: number
}

export const chessRanks: ChessRank[] = [
  { rank: 1, name: 'Novice', emoji: '🌱', levelsFrom: 1, levelsTo: 10 },
  { rank: 2, name: 'Rookie', emoji: '🍀', levelsFrom: 11, levelsTo: 20 },
  { rank: 3, name: 'Apprentice', emoji: '⭐', levelsFrom: 21, levelsTo: 30 },
  { rank: 4, name: 'Skilled', emoji: '🛡', levelsFrom: 31, levelsTo: 40 },
  { rank: 5, name: 'Advanced', emoji: '⚔', levelsFrom: 41, levelsTo: 50 },
  { rank: 6, name: 'Elite', emoji: '🔥', levelsFrom: 51, levelsTo: 60 },
  { rank: 7, name: 'Expert', emoji: '💎', levelsFrom: 61, levelsTo: 70 },
  { rank: 8, name: 'Master', emoji: '👑', levelsFrom: 71, levelsTo: 80 },
  { rank: 9, name: 'Legend', emoji: '🌌', levelsFrom: 81, levelsTo: 90 },
]

export const TOTAL_CHESS_LEVELS = 90
export const LEVELS_PER_RANK = 10

export function rankForLevel(level: number): ChessRank {
  const idx = Math.min(9, Math.max(1, Math.ceil(level / LEVELS_PER_RANK)))
  return chessRanks[idx - 1]
}

/** EXP гараг нээгдэх бүрд — наранд ойртох тусам (rank өндөр болох тусам) их. */
export function rankUnlockExp(rank: number): number {
  return rank * 15
}
