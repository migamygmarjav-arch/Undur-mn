import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import ExerciseMedia from '../components/ExerciseMedia'
import { dayPlans, exerciseById, exercises } from '../data/exercises'
import { useApp } from '../context/AppContext'
import { unlockedDayCount } from '../lib/dayGating'

const categories = ['Бүгд', 'Сунгалт', 'Үсрэлт', 'Хөдөлгөөн', 'Хүчний', 'Йога', 'Тэнцвэр'] as const

export default function Exercises() {
  const { completedExerciseIds, profile } = useApp()
  const unlocked = unlockedDayCount(profile, dayPlans.length)
  const visibleDayPlans = dayPlans.slice(0, Math.min(unlocked + 7, dayPlans.length))
  const [activeDay, setActiveDay] = useState(unlocked)
  const [category, setCategory] = useState<(typeof categories)[number]>('Бүгд')
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const plan = dayPlans.find((d) => d.day === activeDay)!
  const dayExercises = plan.exerciseIds.map((id) => exerciseById(id)!).filter(Boolean)
  const dayDoneCount = dayExercises.filter((e) => completedExerciseIds.has(e.id)).length
  const isActiveLocked = activeDay > unlocked

  const filteredLibrary = exercises.filter(
    (e) => (category === 'Бүгд' || e.category === category) && e.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-4xl mx-auto pb-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">Дасгал</h1>
            <p className="text-ink-400 dark:text-ink-300 text-sm mt-1">
              {unlocked}/{dayPlans.length} өдөр нээгдсэн — өдөр бүр шинэ өдөр нээгдэнэ
            </p>
          </div>
        </div>

        <div className="flex gap-2 mt-6 overflow-x-auto pb-2 -mx-5 px-5 sm:mx-0 sm:px-0">
          {visibleDayPlans.map((d) => {
            const dCompleted = d.exerciseIds.every((id) => completedExerciseIds.has(id))
            const locked = d.day > unlocked
            return (
              <button
                key={d.day}
                onClick={() => setActiveDay(d.day)}
                disabled={locked}
                className={`shrink-0 flex flex-col items-center justify-center w-16 h-16 rounded-2xl border-2 font-display font-bold transition-all ${
                  activeDay === d.day
                    ? 'bg-grad-primary text-white border-transparent shadow-glow'
                    : locked
                    ? 'bg-ink-50 dark:bg-white/5 border-ink-100 dark:border-white/10 text-ink-300 opacity-60 cursor-not-allowed'
                    : dCompleted
                    ? 'bg-mint-400/10 border-mint-400/30 text-mint-600'
                    : 'bg-white dark:bg-ink-800 border-ink-100 dark:border-white/10 text-ink-500 dark:text-ink-300'
                }`}
              >
                <span className="text-[10px] font-medium opacity-80">Өдөр</span>
                <span className="text-lg leading-none">{d.day}</span>
                {locked ? <span className="text-[9px]">🔒</span> : dCompleted && <span className="text-[9px]">✓</span>}
              </button>
            )
          })}
        </div>

        <Card className="mt-6">
          {isActiveLocked ? (
            <div className="text-center py-10">
              <span className="text-3xl">🔒</span>
              <p className="font-display font-bold text-ink-900 dark:text-white mt-3">Энэ өдөр хараахан нээгдээгүй</p>
              <p className="text-ink-400 dark:text-ink-300 text-sm mt-1">
                Өдөр {activeDay}-ийн төлөвлөгөө {activeDay - unlocked} хоногийн дараа нээгдэнэ
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-violet-500 font-semibold">Өдөр {plan.day}</p>
                  <h2 className="font-display font-bold text-xl text-ink-900 dark:text-white">{plan.title}</h2>
                </div>
                <span className="text-xs text-ink-300">{dayDoneCount}/{dayExercises.length} дуусгасан</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-5">
                {dayExercises.map((ex, i) => {
                  const done = completedExerciseIds.has(ex.id)
                  return (
                    <motion.button
                      key={ex.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      onClick={() => navigate(`/exercises/${ex.id}`)}
                      className={`text-left rounded-xl2 border p-4 hover:border-violet-300 hover:shadow-soft transition-all bg-white dark:bg-ink-800 ${
                        done ? 'border-mint-400/40 bg-mint-400/5' : 'border-ink-100 dark:border-white/10'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <ExerciseMedia exercise={ex} variant="thumb" />
                        {done ? (
                          <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-mint-400/20 text-mint-600">✓ Дууссан</span>
                        ) : (
                          <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-ink-100 text-ink-500 dark:text-ink-300">{ex.difficulty}</span>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-ink-900 dark:text-white mt-3 text-sm">{ex.name}</h3>
                      <p className="text-xs text-ink-400 dark:text-ink-300 mt-1 line-clamp-2">{ex.description}</p>
                      <div className="flex items-center gap-3 mt-3 text-[11px] text-ink-300">
                        <span>⏱ {ex.duration} мин</span>
                        <span>🔁 {ex.sets} x {ex.reps}</span>
                      </div>
                    </motion.button>
                  )
                })}
              </div>
            </>
          )}
        </Card>

        <div className="mt-10">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h2 className="font-display font-bold text-lg text-ink-900 dark:text-white">Дасгалын сан ({exercises.length})</h2>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Дасгал хайх..."
              className="rounded-xl border border-ink-100 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 w-full sm:w-56"
            />
          </div>

          <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  category === c ? 'bg-violet-600 text-white border-violet-600' : 'bg-white text-ink-500 dark:text-ink-300 border-ink-100'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
            {filteredLibrary.slice(0, 60).map((ex) => {
              const done = completedExerciseIds.has(ex.id)
              return (
                <button
                  key={ex.id}
                  onClick={() => navigate(`/exercises/${ex.id}`)}
                  className={`text-left rounded-xl2 border p-4 bg-white hover:border-violet-300 hover:shadow-soft transition-all ${
                    done ? 'border-mint-400/40 bg-mint-400/5' : 'border-ink-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <ExerciseMedia exercise={ex} variant="thumb" />
                    {done && <span className="text-mint-500 text-sm">✓</span>}
                  </div>
                  <h3 className="font-display font-bold text-ink-900 dark:text-white mt-3 text-sm">{ex.name}</h3>
                  <p className="text-[11px] text-ink-300 mt-1">{ex.category} • {ex.difficulty}</p>
                </button>
              )
            })}
            {filteredLibrary.length === 0 && (
              <p className="text-sm text-ink-300 col-span-full text-center py-10">Тохирох дасгал олдсонгүй</p>
            )}
          </div>
          {filteredLibrary.length > 60 && (
            <p className="text-center text-xs text-ink-300 mt-4">
              {filteredLibrary.length - 60} дасгал нэмэлтээр байна — нарийвчлан хайж олоорой
            </p>
          )}
        </div>
      </div>
    </AppShell>
  )
}
