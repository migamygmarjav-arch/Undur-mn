import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import Button from '../components/Button'
import SpaceScene from '../components/SpaceScene'
import SpaceAmbience from '../components/SpaceAmbience'
import { spaceTips } from '../data/spaceTips'
import { chessRanks, rankForLevel, TOTAL_CHESS_LEVELS } from '../data/chessRanks'
import { useApp } from '../context/AppContext'

export default function Ogtorgui() {
  const { chessProgress } = useApp()
  const navigate = useNavigate()
  const unlockedCount = Math.floor(chessProgress / 10)
  const allUnlocked = unlockedCount >= 9
  const [viewedIndex, setViewedIndex] = useState<number | null>(null)
  const currentLevel = Math.min(chessProgress + 1, TOTAL_CHESS_LEVELS)
  const currentRank = rankForLevel(currentLevel)

  const viewedTip = viewedIndex !== null ? spaceTips[viewedIndex] : null

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-4xl mx-auto pb-14">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">🪐 Огторгуй</h1>
            <p className="text-ink-400 dark:text-ink-300 text-sm mt-1">
              Шатар тоглож ялж, гараг бүрийг наранд ойртуулан нээгээрэй
            </p>
          </div>
          <span className="text-xs font-semibold bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 px-3 py-1.5 rounded-full">
            {unlockedCount}/9 гараг нээгдсэн
          </span>
        </div>

        <Card className="mt-5 !py-3 !px-4 flex items-center justify-between flex-wrap gap-3">
          <p className="text-xs text-ink-500 dark:text-ink-300">
            Одоогийн зэрэг: <span className="font-semibold text-ink-900 dark:text-white">{currentRank.emoji} {currentRank.name}</span>{' '}
            • Түвшин {currentLevel}/{TOTAL_CHESS_LEVELS}
          </p>
          <Button size="md" onClick={() => navigate('/chess')}>
            ♟️ Шатар тоглох
          </Button>
        </Card>

        <Card className="mt-4 !p-2 bg-gradient-to-b from-[#0b0c1e] to-[#161335] !border-white/10 relative">
          <div className="absolute top-4 right-4 z-10">
            <SpaceAmbience />
          </div>
          <SpaceScene height={440} unlockedCount={unlockedCount} onPlanetClick={setViewedIndex} />
        </Card>
        <p className="text-center text-xs text-ink-300 mt-2">
          🖱️ Чирж эргүүлж, гүйлгэж томруулж болно — нээгдсэн гараг дээр дарж зөвлөмжийг дахин үзээрэй
        </p>

        <AnimatePresence mode="wait">
          {viewedTip && (
            <motion.div
              key={viewedIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="mt-6 bg-grad-primary !border-0 relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{ backgroundImage: 'radial-gradient(circle at 85% 10%, white 0%, transparent 45%)' }}
                />
                <div className="relative flex items-start gap-4">
                  <span className="text-3xl">🪐</span>
                  <div>
                    <p className="text-xs text-white/70 font-semibold">{viewedTip.title}</p>
                    <p className="text-white font-display font-bold text-lg mt-1">{viewedTip.tip}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {allUnlocked && (
          <Card className="mt-6 text-center !py-8 bg-mint-400/10 border-mint-400/30">
            <span className="text-3xl">🏆</span>
            <p className="font-display font-bold text-ink-900 dark:text-white mt-2">
              Бүх 9 гараг нээгдлээ! Та Огторгуйн эзэн боллоо.
            </p>
          </Card>
        )}

        <div className="mt-8">
          <h2 className="font-display font-bold text-lg text-ink-900 dark:text-white mb-3">Шатрын зэрэглэл</h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {chessRanks.map((r) => {
              const unlocked = chessProgress >= r.levelsTo
              const active = currentRank.rank === r.rank
              return (
                <button
                  key={r.rank}
                  onClick={() => navigate('/chess')}
                  className={`rounded-xl p-3 text-center border transition-colors ${
                    active
                      ? 'border-violet-400 bg-violet-50 dark:bg-violet-500/10'
                      : unlocked
                      ? 'border-mint-400/40 bg-mint-400/5'
                      : 'border-ink-100 dark:border-white/10 opacity-50'
                  }`}
                >
                  <p className="text-xl">{r.emoji}</p>
                  <p className="text-[11px] font-semibold text-ink-700 dark:text-ink-100 mt-0.5">{r.name}</p>
                  <p className="text-[10px] text-ink-300 mt-0.5">{r.levelsFrom}-{r.levelsTo}</p>
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mt-6">
          {spaceTips.map((t, i) => {
            // Planet at data-index i unlocks after (9 - i) full ranks are cleared from the outside in.
            const requiredUnlocked = spaceTips.length - i
            const unlocked = unlockedCount >= requiredUnlocked
            return (
              <Card key={t.title} className={`!p-4 ${!unlocked ? 'opacity-50' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="text-xl">{unlocked ? '🪐' : '🔒'}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-ink-900 dark:text-white">{t.title}</p>
                    <p className="text-xs text-ink-400 dark:text-ink-300 mt-0.5 line-clamp-2">
                      {unlocked ? t.tip : 'Шатар тоглож нээ'}
                    </p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </AppShell>
  )
}
