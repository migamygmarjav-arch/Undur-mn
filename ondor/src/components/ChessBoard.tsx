import { useState } from 'react'
import { motion } from 'framer-motion'
import { Chess, type Square } from 'chess.js'

interface ChessBoardProps {
  chess: Chess
  onPlayerMove: (from: Square, to: Square) => void
  disabled: boolean
  playerColor: 'w' | 'b'
  lastMove: { from: Square; to: Square } | null
}

const PIECE_GLYPHS: Record<string, string> = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']

export default function ChessBoard({ chess, onPlayerMove, disabled, playerColor, lastMove }: ChessBoardProps) {
  const [selected, setSelected] = useState<Square | null>(null)

  const ranks = playerColor === 'w' ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8]
  const files = playerColor === 'w' ? FILES : [...FILES].reverse()

  const legalTargets: Square[] = selected
    ? (chess.moves({ square: selected, verbose: true }) as { to: Square }[]).map((m) => m.to)
    : []

  const kingInCheckSquare: Square | null = chess.inCheck()
    ? (chess
        .board()
        .flat()
        .find((c) => c && c.type === 'k' && c.color === chess.turn())?.square as Square | undefined) ?? null
    : null

  function handleSquareClick(square: Square) {
    if (disabled) return
    const piece = chess.get(square)

    if (selected && legalTargets.includes(square)) {
      onPlayerMove(selected, square)
      setSelected(null)
      return
    }

    if (piece && piece.color === playerColor && chess.turn() === playerColor) {
      setSelected(square)
    } else {
      setSelected(null)
    }
  }

  return (
    <div className="grid grid-cols-8 rounded-xl2 overflow-hidden border-2 border-violet-300 dark:border-violet-500/40 shadow-glow select-none max-w-md mx-auto w-full aspect-square">
      {ranks.map((rank) =>
        files.map((file) => {
          const square = `${file}${rank}` as Square
          const piece = chess.get(square)
          const isDark = (FILES.indexOf(file) + rank) % 2 === 0
          const isSelected = selected === square
          const isTarget = legalTargets.includes(square)
          const isLastMove = lastMove && (lastMove.from === square || lastMove.to === square)
          const isCheck = kingInCheckSquare === square

          return (
            <button
              key={square}
              onClick={() => handleSquareClick(square)}
              disabled={disabled}
              className={`relative flex items-center justify-center aspect-square text-2xl sm:text-3xl transition-colors ${
                isDark ? 'bg-[#a892e0] dark:bg-[#4a3a7a]' : 'bg-[#f3ecff] dark:bg-[#2e2450]'
              } ${isSelected ? '!bg-amber-300 dark:!bg-amber-500/70' : ''} ${
                isLastMove && !isSelected ? '!bg-mint-300/70 dark:!bg-mint-500/30' : ''
              } ${isCheck ? '!bg-coral-400/70' : ''}`}
            >
              {piece && (
                <motion.span
                  key={`${square}-${piece.type}-${piece.color}`}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.15 }}
                  className={
                    piece.color === 'w'
                      ? 'text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.9)] [-webkit-text-stroke:1px_black]'
                      : 'text-[#1a1625] drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]'
                  }
                >
                  {PIECE_GLYPHS[`${piece.color}${piece.type}`]}
                </motion.span>
              )}
              {isTarget && !piece && <span className="absolute w-3.5 h-3.5 rounded-full bg-mint-500/80 shadow" />}
              {isTarget && piece && <span className="absolute inset-1 rounded-md ring-[3px] ring-mint-500/90" />}
            </button>
          )
        })
      )}
    </div>
  )
}
