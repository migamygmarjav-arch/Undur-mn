import AppShell from '../components/AppShell'
import Card from '../components/Card'
import { useApp } from '../context/AppContext'
import { seasonTiers, currentSeasonTier, nextSeasonTier, monthLabel } from '../data/seasonTiers'

export default function SeasonPass() {
  const { seasonExp } = useApp()
  const current = currentSeasonTier(seasonExp)
  const next = nextSeasonTier(seasonExp)
  const progressToNext = next ? ((seasonExp - current.expRequired) / (next.expRequired - current.expRequired)) * 100 : 100

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-2xl mx-auto pb-14">
        <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">🎫 Season Pass</h1>
        <p className="text-ink-400 dark:text-ink-300 text-sm mt-1">{monthLabel()}-ийн EXP-ээр шат ахиж, шинэ зэрэглэл нээ</p>

        <Card className="mt-6 bg-grad-primary !border-0 relative overflow-hidden text-center !py-8">
          <div
            className="absolute inset-0 opacity-20"
            style={{ backgroundImage: 'radial-gradient(circle at 85% 10%, white 0%, transparent 45%)' }}
          />
          <div className="relative">
            <span className="text-5xl">{current.emoji}</span>
            <p className="font-display font-extrabold text-2xl text-white mt-2">{current.name}</p>
            <p className="text-white/70 text-sm mt-1">Энэ сард нийт {seasonExp} EXP цуглуулсан</p>
            {next && (
              <>
                <div className="h-2 rounded-full bg-white/20 overflow-hidden mt-4 max-w-xs mx-auto">
                  <div className="h-full bg-white rounded-full transition-all" style={{ width: `${Math.min(100, progressToNext)}%` }} />
                </div>
                <p className="text-white/70 text-xs mt-2">
                  {next.emoji} {next.name} хүртэл {next.expRequired - seasonExp} EXP үлдлээ
                </p>
              </>
            )}
          </div>
        </Card>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          {seasonTiers.map((t) => {
            const unlocked = seasonExp >= t.expRequired
            const active = t.tier === current.tier
            return (
              <Card
                key={t.tier}
                className={`!p-4 text-center ${
                  active ? '!border-violet-400 bg-violet-50 dark:bg-violet-500/10' : !unlocked ? 'opacity-50' : ''
                }`}
              >
                <p className="text-2xl">{unlocked ? t.emoji : '🔒'}</p>
                <p className="text-xs font-semibold text-ink-900 dark:text-white mt-1">{t.name}</p>
                <p className="text-[10px] text-ink-300 mt-0.5">{t.expRequired} EXP</p>
              </Card>
            )
          })}
        </div>

        <p className="text-center text-xs text-ink-300 mt-6">
          Season Pass сар бүр шинэчлэгддэг — дараа сар шинэ 0-ээс эхэлнэ.
        </p>
      </div>
    </AppShell>
  )
}
