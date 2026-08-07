import { Chess, type Move } from 'chess.js'

const PIECE_VALUES: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }

// Simple positional bonus: center squares favored slightly (encourages less random-looking play)
const CENTER_BONUS: Record<string, number> = {}
;['d4', 'd5', 'e4', 'e5'].forEach((sq) => (CENTER_BONUS[sq] = 0.3))
;['c3', 'c4', 'c5', 'c6', 'd3', 'd6', 'e3', 'e6', 'f3', 'f4', 'f5', 'f6'].forEach((sq) => (CENTER_BONUS[sq] = 0.12))

function evaluateBoard(chess: Chess): number {
  const board = chess.board()
  let score = 0
  for (const row of board) {
    for (const cell of row) {
      if (!cell) continue
      const value = PIECE_VALUES[cell.type] + (CENTER_BONUS[cell.square] ?? 0)
      score += cell.color === 'w' ? value : -value
    }
  }
  return score
}

function minimax(chess: Chess, depth: number, alpha: number, beta: number, maximizing: boolean): number {
  if (depth === 0 || chess.isGameOver()) {
    if (chess.isCheckmate()) return maximizing ? -1000 : 1000
    return evaluateBoard(chess)
  }

  const moves = chess.moves({ verbose: true }) as Move[]
  if (maximizing) {
    let best = -Infinity
    for (const m of moves) {
      chess.move({ from: m.from, to: m.to, promotion: m.promotion })
      const val = minimax(chess, depth - 1, alpha, beta, false)
      chess.undo()
      best = Math.max(best, val)
      alpha = Math.max(alpha, val)
      if (beta <= alpha) break
    }
    return best
  } else {
    let best = Infinity
    for (const m of moves) {
      chess.move({ from: m.from, to: m.to, promotion: m.promotion })
      const val = minimax(chess, depth - 1, alpha, beta, true)
      chess.undo()
      best = Math.min(best, val)
      beta = Math.min(beta, val)
      if (beta <= alpha) break
    }
    return best
  }
}

/** Түвшин (1-90)-с хамаарсан хайлтын гүн ба алдаа хийх магадлал. */
function difficultyFor(level: number): { depth: number; blunderChance: number } {
  if (level <= 10) return { depth: 1, blunderChance: 0.55 }
  if (level <= 20) return { depth: 1, blunderChance: 0.35 }
  if (level <= 30) return { depth: 2, blunderChance: 0.28 }
  if (level <= 40) return { depth: 2, blunderChance: 0.2 }
  if (level <= 50) return { depth: 2, blunderChance: 0.14 }
  if (level <= 60) return { depth: 3, blunderChance: 0.1 }
  if (level <= 70) return { depth: 3, blunderChance: 0.06 }
  if (level <= 80) return { depth: 3, blunderChance: 0.03 }
  return { depth: 3, blunderChance: 0.0 }
}

/** AI (Black)-ийн дараагийн нүүдлийг сонгоно. */
export function pickAIMove(chess: Chess, level: number): Move | null {
  const legalMoves = chess.moves({ verbose: true }) as Move[]
  if (legalMoves.length === 0) return null

  const { depth, blunderChance } = difficultyFor(level)

  if (Math.random() < blunderChance) {
    return legalMoves[Math.floor(Math.random() * legalMoves.length)]
  }

  let bestMove: Move = legalMoves[0]
  let bestValue = Infinity // Black minimizes the (white-favoring) evaluation

  const shuffled = [...legalMoves].sort(() => Math.random() - 0.5)
  for (const m of shuffled) {
    chess.move({ from: m.from, to: m.to, promotion: m.promotion })
    const value = minimax(chess, depth - 1, -Infinity, Infinity, true)
    chess.undo()
    if (value < bestValue) {
      bestValue = value
      bestMove = m
    }
  }
  return bestMove
}
