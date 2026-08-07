import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Chess, type Square } from 'chess.js'
import { motion, AnimatePresence } from 'framer-motion'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import Button from '../components/Button'
import ChessBoard from '../components/ChessBoard'
import { useApp } from '../context/AppContext'
import { pickAIMove } from '../lib/chessAI'
import { chessSounds } from '../lib/chessSounds'
import { chessRanks, rankForLevel, TOTAL_CHESS_LEVELS } from '../data/chessRanks'
import { spaceTips } from '../data/spaceTips'
import { trackEvent, AnalyticsEvents } from '../lib/analytics'

type GameStatus = 'playing' | 'won' | 'lost' | 'draw'

export default function ChessPage() {
  const { chessProgress, recordChessWin } = useApp()
  const navigate = useNavigate()

  const currentLevel = Math.min(chessProgress + 1, TOTAL_CHESS_LEVELS)
  const currentRank = rankForLevel(currentLevel)
  const allLevelsDone = chessProgress >= TOTAL_CHESS_LEVELS

  const [chess] = useState(() => new Chess())
  const [, forceUpdate] = useState(0)
  const [status, setStatus] = useState<GameStatus>('playing')
  const [unlockedRank, setUnlockedRank] = useState<number | null>(null)
  const [aiThinking, setAiThinking] = useState(false)
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null)

  const rerender = () => forceUpdate((n) => n + 1)

  const newGame = () => {
    chess.reset()
    setStatus('playing')
    setUnlockedRank(null)
    setLastMove(null)
    rerender()
  }

  function checkGameEnd(): GameStatus | null {
    if (chess.isCheckmate()) return chess.turn() === 'b' ? 'won' : 'lost'
    if (chess.isDraw() || chess.isStalemate() || chess.isThreefoldRepetition() || chess.isInsufficientMaterial()) return 'draw'
    return null
  }

  function handlePlayerMove(from: Square, to: Square) {
    if (status !== 'playing') return
    const wasCapture = Boolean(chess.get(to))
    try {
      const promotion = shouldPromote(from, to) ? 'q' : undefined
      chess.move({ from, to, promotion })
    } catch {
      return
    }
    setLastMove({ from, to })
    wasCapture ? chessSounds.capture() : chessSounds.move()
    rerender()

    const end = checkGameEnd()
    if (end) {
      finishGame(end)
      return
    }

    setAiThinking(true)
    setTimeout(() => {
      const aiMove = pickAIMove(chess, currentLevel)
      if (aiMove) {
        const aiCapture = Boolean(chess.get(aiMove.to))
        chess.move({ from: aiMove.from, to: aiMove.to, promotion: aiMove.promotion })
        setLastMove({ from: aiMove.from, to: aiMove.to })
        aiCapture ? chessSounds.capture() : chessSounds.move()
      }
      rerender()
      setAiThinking(false)

      const endAfterAI = checkGameEnd()
      if (endAfterAI) finishGame(endAfterAI)
    }, 350)
  }

  function shouldPromote(from: Square, to: Square) {
    const piece = chess.get(from)
    if (!piece || piece.type !== 'p') return false
    const targetRank = to[1]
    return (piece.color === 'w' && targetRank === '8') || (piece.color === 'b' && targetRank === '1')
  }

  function finishGame(result: GameStatus) {
    setStatus(result)
    if (result === 'won') {
      chessSounds.win()
      const rank = recordChessWin()
      if (rank) setUnlockedRank(rank)
    } else if (result === 'lost') {
      chessSounds.lose()
      trackEvent(AnalyticsEvents.CHESS_GAME_LOST, { level: currentLevel })
    } else {
      chessSounds.draw()
    }
  }

  const statusMessage = useMemo(() => {
    if (status === 'won') return unlockedRank ? `🎉 Яллаа! ${unlockedRank}-р гараг нээгдлээ!` : '🎉 Та яллаа!'
    if (status === 'lost') return '😔 Та ялагдлаа — дахин оролдоорой'
    if (status === 'draw') return '🤝 Тэнцлээ — дахин оролдоорой'
    return null
  }, [status, unlockedRank])

  if (allLevelsDone) {
    return (
      <AppShell>
        <div className="px-5 sm:px-8 pt-8 max-w-2xl mx-auto pb-14 text-center">
          <span className="text-4xl">🌌</span>
          <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white mt-4">
            Та бүх 90 түвшинг дийллээ!
          </h1>
          <p className="text-ink-400 dark:text-ink-300 text-sm mt-2">Бүх 9 гараг нээгдлээ. Огторгуйгаа үзээрэй.</p>
          <Button className="mt-6" onClick={() => navigate('/ogtorgui')}>
            🪐 Огторгуй руу очих
          </Button>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-2xl mx-auto pb-14">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">♟️ Шатар</h1>
            <p className="text-ink-400 dark:text-ink-300 text-sm mt-1">Ялж байж гараг нээж, Огторгуйгоо тэлээрэй</p>
          </div>
          <span className="text-xs font-semibold bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 px-3 py-1.5 rounded-full">
            {currentRank.emoji} {currentRank.name} • Түвшин {currentLevel}/{TOTAL_CHESS_LEVELS}
          </span>
        </div>

        <Card className="mt-5 !py-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink-500 dark:text-ink-300">
              Энэ rank-д {((currentLevel - 1) % 10) + 1}/10
            </span>
            <span className="text-ink-500 dark:text-ink-300">Нийт нээгдсэн гараг: {Math.floor(chessProgress / 10)}/9</span>
          </div>
          <div className="h-1.5 rounded-full bg-ink-100 dark:bg-white/10 overflow-hidden mt-2">
            <div
              className="h-full bg-grad-primary rounded-full transition-all"
              style={{ width: `${(((currentLevel - 1) % 10) / 10) * 100}%` }}
            />
          </div>
        </Card>

        <Card className="mt-5">
          <ChessBoard chess={chess} onPlayerMove={handlePlayerMove} disabled={status !== 'playing' || aiThinking} playerColor="w" lastMove={lastMove} />
          <p className="text-center text-xs text-ink-300 mt-3">
            {aiThinking ? 'Өрсөлдөгч бодож байна...' : status === 'playing' ? 'Та цагаанаар тоглож байна — нүүхийн шоог дар' : ''}
          </p>
        </Card>

        <AnimatePresence>
          {statusMessage && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <Card className={`mt-5 text-center !py-6 ${status === 'won' ? 'bg-mint-400/10 border-mint-400/30' : 'bg-amber-400/10 border-amber-400/30'}`}>
                <p className="font-display font-bold text-ink-900 dark:text-white">{statusMessage}</p>
                {unlockedRank && (
                  <p className="text-xs text-ink-500 dark:text-ink-300 mt-2 max-w-sm mx-auto">
                    {spaceTips[9 - unlockedRank]?.title}: {spaceTips[9 - unlockedRank]?.tip}
                  </p>
                )}
                <div className="flex gap-3 justify-center mt-4">
                  <Button variant="outline" onClick={newGame}>
                    {status === 'won' ? 'Дараагийн тоглолт' : 'Дахин оролдох'}
                  </Button>
                  {unlockedRank && <Button onClick={() => navigate('/ogtorgui')}>🪐 Огторгуй үзэх</Button>}
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-8">
          {chessRanks.map((r) => {
            const unlocked = chessProgress >= r.levelsTo
            const active = currentRank.rank === r.rank
            return (
              <div
                key={r.rank}
                className={`rounded-xl p-2.5 text-center border ${
                  active
                    ? 'border-violet-400 bg-violet-50 dark:bg-violet-500/10'
                    : unlocked
                    ? 'border-mint-400/40 bg-mint-400/5'
                    : 'border-ink-100 dark:border-white/10 opacity-50'
                }`}
              >
                <p className="text-lg">{r.emoji}</p>
                <p className="text-[10px] font-semibold text-ink-700 dark:text-ink-100 mt-0.5">{r.name}</p>
              </div>
            )
          })}
        </div>
      </div>
    </AppShell>
  )
}
