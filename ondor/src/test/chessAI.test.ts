import { describe, it, expect } from 'vitest'
import { Chess } from 'chess.js'
import { pickAIMove } from '../lib/chessAI'

describe('pickAIMove', () => {
  it('returns a legal move for the starting position', () => {
    const chess = new Chess()
    chess.move('e4') // white moves, now it's black's turn
    const move = pickAIMove(chess, 1)
    expect(move).not.toBeNull()
    const legalMoves = chess.moves({ verbose: true })
    expect(legalMoves.some((m) => m.from === move?.from && m.to === move?.to)).toBe(true)
  })

  it('returns null when there are no legal moves (checkmate)', () => {
    // Fool's mate position — black is checkmated
    const chess = new Chess()
    chess.move('f3')
    chess.move('e5')
    chess.move('g4')
    chess.move('Qh4') // checkmate
    const move = pickAIMove(chess, 50)
    expect(move).toBeNull()
  })

  it('does not mutate the board position after thinking', () => {
    const chess = new Chess()
    chess.move('e4')
    const fenBefore = chess.fen()
    pickAIMove(chess, 60)
    expect(chess.fen()).toBe(fenBefore)
  })

  it('produces a legal move at high difficulty too (deeper search)', () => {
    const chess = new Chess()
    chess.move('d4')
    const move = pickAIMove(chess, 90)
    expect(move).not.toBeNull()
    const legalMoves = chess.moves({ verbose: true })
    expect(legalMoves.some((m) => m.from === move?.from && m.to === move?.to)).toBe(true)
  })
})
