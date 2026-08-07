import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import Button from '../components/Button'
import RingGauge from '../components/RingGauge'
import ProgressBar from '../components/ProgressBar'
import AICoach from '../components/AICoach'
import MotivationCard from '../components/MotivationCard'
import OnboardingModal from '../components/OnboardingModal'
import { useApp } from '../context/AppContext'
import { dayPlans } from '../data/exercises'
import { unlockedDayCount } from '../lib/dayGating'
import { nutritionPlanForDay } from '../data/nutrition'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from 'recharts'

const coachGreetings = [
  'Өнөөдөр жаахан ахиц гаргая — эхлэхэд бэлэн үү?',
  'Дасгалаа хийж, EXP цуглуулаарай! Чи чадна.',
  'Унтах цагаа бүү мартаарай — өсөлтийн даавар шөнө ялгардаг шүү.',
  'Ус уухаа мартуузай, биед их хэрэгтэй.',
]

export default function Dashboard() {
  const {
    profile,
    missions,
    toggleMission,
    result,
    completedExerciseIds,
    questionnaireDone,
    weeklyExercises,
    weeklyTarget,
    weeklyClaimed,
    claimWeeklyReward,
    weeklyMissions,
    weeklyMissionsTarget,
    weeklyMissionsClaimed,
    claimWeeklyMissionsReward,
    weeklyChessWins,
    weeklyChessTarget,
    weeklyChessClaimed,
    claimWeeklyChessReward,
    seasonExp,
    completeOnboarding,
  } = useApp()
  const navigate = useNavigate()
  const doneCount = missions.filter((m) => m.done).length
  const unlocked = unlockedDayCount(profile, dayPlans.length)
  const today =
    dayPlans.slice(0, unlocked).find((d) => !d.exerciseIds.every((id) => completedExerciseIds.has(id))) ??
    dayPlans[unlocked - 1] ??
    dayPlans[0]
  const todayDoneCount = today.exerciseIds.filter((id) => completedExerciseIds.has(id)).length
  const todayNutrition = nutritionPlanForDay(today.day)
  const greeting = coachGreetings[new Date().getDate() % coachGreetings.length]

  return (
    <AppShell>
      {!profile.onboardingSeen && <OnboardingModal onDone={completeOnboarding} />}
      <div className="px-5 sm:px-8 pt-8 max-w-3xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-ink-400 dark:text-ink-300 text-sm">Сайн байна уу,</p>
            <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">{profile.name} 👋</h1>
          </div>
          <StreakBadge streak={profile.streak} />
        </div>

        {!questionnaireDone && (
          <Card className="mt-6 bg-grad-primary !border-0 text-center !py-8">
            <p className="text-white font-display font-bold text-lg">Асуулгаа бөглөөгүй байна</p>
            <p className="text-white/75 text-sm mt-1">Хувийн өсөлтийн оноо, төлөвлөгөөгөө авахын тулд асуулгаа бөглөнө үү</p>
            <Button className="mt-4 !bg-white !text-violet-700" onClick={() => navigate('/questionnaire')}>
              Асуулга бөглөх →
            </Button>
          </Card>
        )}

        <div className="mt-6">
          <AICoach gender={profile.gender} tip={greeting} />
        </div>

        <div className="mt-4">
          <MotivationCard />
        </div>

        <Card className="mt-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm">📅 7 хоногийн зорилтууд</h3>
            <button onClick={() => navigate('/season')} className="text-xs font-semibold text-violet-600 dark:text-violet-300">
              🎫 Season Pass →
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <WeeklyChallengeRow
              icon="🏋️"
              label={`${weeklyTarget} дасгал хийх`}
              current={weeklyExercises}
              target={weeklyTarget}
              reward={50}
              claimed={weeklyClaimed}
              onClaim={claimWeeklyReward}
            />
            <WeeklyChallengeRow
              icon="✅"
              label={`${weeklyMissionsTarget} даалгавар гүйцэтгэх`}
              current={weeklyMissions}
              target={weeklyMissionsTarget}
              reward={40}
              claimed={weeklyMissionsClaimed}
              onClaim={claimWeeklyMissionsReward}
            />
            <WeeklyChallengeRow
              icon="♟️"
              label={`${weeklyChessTarget} шатрын тоглолт хожих`}
              current={weeklyChessWins}
              target={weeklyChessTarget}
              reward={35}
              claimed={weeklyChessClaimed}
              onClaim={claimWeeklyChessReward}
            />
          </div>
          <p className="text-[11px] text-ink-300 mt-3">Энэ сард нийт {seasonExp} EXP цуглуулсан 🎫</p>
        </Card>

        <div className="grid md:grid-cols-3 gap-5 mt-6">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="md:col-span-1">
            <Card className="text-center h-full flex flex-col items-center justify-center !py-8">
              {result ? (
                <>
                  <RingGauge value={result.growthScore} label={String(result.growthScore)} sublabel="Өсөлтийн оноо" size={140} />
                  <p className="text-xs text-ink-300 mt-3">Асуулгын үр дүнгээс тооцоолсон</p>
                </>
              ) : (
                <>
                  <RingGauge value={0} label="—" sublabel="Оноогүй" size={140} />
                  <p className="text-xs text-ink-300 mt-3">Асуулга бөглөөгүй</p>
                </>
              )}
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="md:col-span-2">
            <Card className="h-full">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-ink-900 dark:text-white">Түвшин {profile.level}</h3>
                <span className="text-xs text-ink-300 tabular-nums">
                  {profile.exp}/{profile.expToNext} EXP
                </span>
              </div>
              <ProgressBar value={(profile.exp / profile.expToNext) * 100} className="mt-3" />

              <div className="grid grid-cols-4 gap-3 mt-6">
                <DailyStat icon="📏" label="Өндөр" value={profile.height ? `${profile.height} см` : '—'} />
                <DailyStat icon="⚖️" label="Жин" value={profile.weight ? `${profile.weight} кг` : '—'} />
                <DailyStat icon="🏋️" label="Дасгал" value={`${todayDoneCount}/${today.exerciseIds.length}`} />
                <DailyStat icon="✅" label="Даалгавар" value={`${doneCount}/${missions.length}`} />
              </div>
            </Card>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-5">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-ink-900 dark:text-white">Өнөөдрийн даалгавар</h3>
              <span className="text-xs text-ink-300">{doneCount}/{missions.length}</span>
            </div>
            <div className="flex flex-col gap-2.5 max-h-72 overflow-y-auto pr-1">
              {missions.map((m) => (
                <button
                  key={m.id}
                  onClick={() => toggleMission(m.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                    m.done ? 'bg-mint-400/10 border-mint-400/30' : 'bg-white border-ink-100 hover:border-violet-200'
                  }`}
                >
                  <span className="text-xl">{m.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${m.done ? 'text-ink-400 dark:text-ink-300 line-through' : 'text-ink-900 dark:text-white'}`}>{m.title}</p>
                    <p className="text-[11px] text-ink-300 truncate">{m.desc}</p>
                  </div>
                  <span className={`text-xs font-semibold ${m.done ? 'text-mint-500' : 'text-violet-500'}`}>+{m.exp}</span>
                  <span
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      m.done ? 'bg-mint-500 border-mint-500 text-white' : 'border-ink-200'
                    }`}
                  >
                    {m.done && '✓'}
                  </span>
                </button>
              ))}
            </div>
          </Card>

          <div className="flex flex-col gap-5">
            <Card className="bg-grad-primary !border-0 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 90% 0%, white 0%, transparent 45%)' }} />
              <div className="relative">
                <p className="text-white/70 text-xs font-medium">Өнөөдрийн дасгал</p>
                <h3 className="font-display font-bold text-white text-lg mt-1">
                  Өдөр {today.day}: {today.title}
                </h3>
                <p className="text-white/70 text-xs mt-1">{today.exerciseIds.length} дасгал • {todayDoneCount} дуусгасан</p>
                <Button className="mt-4 !bg-white !text-violet-700" size="md" onClick={() => navigate('/exercises')}>
                  Дасгал эхлүүлэх →
                </Button>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm">Өнөөдрийн хоол тэжээл</h3>
                <span className="text-xs text-ink-300">{todayNutrition.targetCalories} ккал</span>
              </div>
              <p className="text-xs text-ink-500 dark:text-ink-300 leading-relaxed">{todayNutrition.tip}</p>
              <Button variant="outline" size="md" full className="mt-4" onClick={() => navigate('/nutrition')}>
                Дэлгэрэнгүй харах →
              </Button>
            </Card>
          </div>
        </div>

        {result && (
          <Card className="mt-5">
            <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-3">Ахицын түүх</h3>
            <ProgressChart />
          </Card>
        )}
      </div>
    </AppShell>
  )
}

function ProgressChart() {
  const { progressHistory } = useApp()
  if (progressHistory.length < 2) {
    return (
      <p className="text-xs text-ink-300 py-6 text-center">
        Ахицын график хэрэглэж эхэлснээс хойш хуримтлагдана. Одоогоор эхний өгөгдөл л бүртгэгдсэн байна.
      </p>
    )
  }
  return (
    <div style={{ width: '100%', height: 110 }}>
      <ResponsiveContainer>
        <AreaChart data={progressHistory}>
          <defs>
            <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7B5CF0" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#7B5CF0" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#9691A8' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, border: '1px solid #E7E4F0' }} />
          <Area type="monotone" dataKey="growthScore" stroke="#7B5CF0" fill="url(#gs)" strokeWidth={2.5} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function StreakBadge({ streak }: { streak: number }) {
  return (
    <div className="flex items-center gap-1.5 bg-amber-400/15 text-amber-500 font-display font-bold px-3 py-1.5 rounded-full text-sm">
      🔥 {streak}
    </div>
  )
}

function WeeklyChallengeRow({
  icon,
  label,
  current,
  target,
  reward,
  claimed,
  onClaim,
}: {
  icon: string
  label: string
  current: number
  target: number
  reward: number
  claimed: boolean
  onClaim: () => void
}) {
  const pct = Math.min(100, (current / target) * 100)
  const done = current >= target
  return (
    <div className="flex items-center gap-3">
      <span className="text-lg shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-700 dark:text-ink-100 font-medium">{label}</span>
          <span className="text-ink-300 tabular-nums">
            {Math.min(current, target)}/{target}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-ink-100 dark:bg-white/10 overflow-hidden mt-1">
          <div className="h-full bg-grad-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>
      {claimed ? (
        <span className="text-[10px] font-semibold bg-mint-400/20 text-mint-600 px-2 py-1 rounded-full shrink-0">✓</span>
      ) : done ? (
        <button onClick={onClaim} className="text-[10px] font-semibold bg-violet-600 text-white px-2.5 py-1 rounded-full shrink-0">
          +{reward} EXP
        </button>
      ) : (
        <span className="text-[10px] text-ink-300 shrink-0">+{reward}</span>
      )}
    </div>
  )
}

function DailyStat({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="text-center bg-violet-50/60 rounded-xl py-2.5">
      <p className="text-base">{icon}</p>
      <p className="font-display font-bold text-ink-900 dark:text-white text-xs mt-1">{value}</p>
      <p className="text-[10px] text-ink-300">{label}</p>
    </div>
  )
}
