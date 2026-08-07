import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import AvatarRenderer from '../components/AvatarRenderer'
import { useApp } from '../context/AppContext'
import { fetchTopLeaderboard, type LeaderboardEntry } from '../lib/leaderboardService'

export default function Leaderboard() {
  const { uid } = useApp()
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTopLeaderboard(30)
      .then(setEntries)
      .finally(() => setLoading(false))
  }, [])

  const myRank = entries.findIndex((e) => e.uid === uid)

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-2xl mx-auto pb-14">
        <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">🏆 Тэргүүлэгчид</h1>
        <p className="text-ink-400 dark:text-ink-300 text-sm mt-1">
          Нэр харагдахгүй — зөвхөн avatar, түвшин, дараалал. Хувийн мэдээлэл хамгаалагдсан.
        </p>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 rounded-full border-4 border-violet-200 border-t-violet-600 animate-spin" />
          </div>
        ) : entries.length === 0 ? (
          <Card className="mt-6 text-center !py-10">
            <span className="text-3xl">🏆</span>
            <p className="font-display font-bold text-ink-900 dark:text-white mt-3">Одоогоор хоосон байна</p>
            <p className="text-ink-400 dark:text-ink-300 text-sm mt-1">Даалгавраа гүйцэтгэж, эхний байрыг эзлээрэй!</p>
          </Card>
        ) : (
          <div className="flex flex-col gap-2 mt-6">
            {entries.map((e, i) => {
              const isMe = e.uid === uid
              const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : null
              return (
                <motion.div
                  key={e.uid}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <Card
                    className={`!p-3 flex items-center gap-3 ${
                      isMe ? '!border-violet-400 bg-violet-50 dark:bg-violet-500/10' : ''
                    }`}
                  >
                    <span className="w-8 text-center font-display font-bold text-ink-400 text-sm shrink-0">
                      {medal ?? i + 1}
                    </span>
                    <AvatarRenderer config={e.avatar} size={44} className="shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-ink-900 dark:text-white">
                        {isMe ? 'Та' : `Тоглогч #${i + 1}`}
                      </p>
                      <p className="text-xs text-ink-300">🔥 {e.streak} өдөр</p>
                    </div>
                    <span className="text-xs font-semibold bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 px-2.5 py-1 rounded-full shrink-0">
                      Түвшин {e.level}
                    </span>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        )}

        {myRank === -1 && !loading && entries.length > 0 && (
          <p className="text-center text-xs text-ink-300 mt-4">
            Та эхний {entries.length}-д ороогүй байна — даалгавраа гүйцэтгэж, EXP цуглуулаарай!
          </p>
        )}
      </div>
    </AppShell>
  )
}
