import { motion } from 'framer-motion'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import { useApp } from '../context/AppContext'

export default function Achievements() {
  const { profile, achievements } = useApp()
  const unlockedCount = achievements.filter((a) => a.unlocked).length

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-3xl mx-auto pb-10">
        <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">Амжилтууд</h1>
        <p className="text-ink-400 dark:text-ink-300 text-sm mt-1">
          {unlockedCount}/{achievements.length} нэгжлээ
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mt-6">
          <StatCard icon="🔥" label="Өдрийн дараалал" value={profile.streak} />
          <StatCard icon="⭐" label="Түвшин" value={profile.level} />
          <StatCard icon="🏆" label="Нээсэн амжилт" value={unlockedCount} />
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          {achievements.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className={`h-full ${!a.unlocked ? 'opacity-70' : ''}`}>
                <div className="flex items-start gap-4">
                  <span
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                      a.unlocked ? 'bg-grad-primary' : 'bg-ink-100 grayscale'
                    }`}
                  >
                    {a.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm">{a.title}</h3>
                      {a.unlocked && <span className="text-mint-500 text-xs">✓</span>}
                    </div>
                    <p className="text-xs text-ink-400 dark:text-ink-300 mt-0.5">{a.desc}</p>
                    <div className="mt-3">
                      <ProgressBar value={(a.progress / a.goal) * 100} />
                      <p className="text-[11px] text-ink-300 mt-1 tabular-nums">
                        {a.progress}/{a.goal}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

function StatCard({ icon, label, value }: { icon: string; label: string; value: number }) {
  return (
    <Card className="text-center !py-5">
      <p className="text-2xl">{icon}</p>
      <p className="font-display font-extrabold text-2xl text-ink-900 dark:text-white mt-1 tabular-nums">{value}</p>
      <p className="text-xs text-ink-300 mt-0.5">{label}</p>
    </Card>
  )
}
