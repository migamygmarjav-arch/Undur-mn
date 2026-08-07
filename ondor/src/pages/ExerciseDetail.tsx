import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import Button from '../components/Button'
import AICoach from '../components/AICoach'
import ExerciseMedia from '../components/ExerciseMedia'
import WorkoutTimer from '../components/WorkoutTimer'
import { exerciseById, dayPlans } from '../data/exercises'
import { useApp } from '../context/AppContext'

export default function ExerciseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toggleExerciseComplete, completedExerciseIds, profile } = useApp()
  const [showConfetti, setShowConfetti] = useState(false)
  const [guidedMode, setGuidedMode] = useState(false)

  const exercise = exerciseById(id ?? '')
  if (!exercise) {
    return (
      <AppShell>
        <div className="px-8 pt-10 text-center text-ink-400 dark:text-ink-300">Дасгал олдсонгүй.</div>
      </AppShell>
    )
  }

  const done = completedExerciseIds.has(exercise.id)
  const plan = dayPlans.find((d) => d.exerciseIds.includes(exercise.id))
  const siblingIds = plan?.exerciseIds ?? []
  const currentPos = siblingIds.indexOf(exercise.id)
  const nextId = currentPos >= 0 && currentPos < siblingIds.length - 1 ? siblingIds[currentPos + 1] : null

  const handleDone = () => {
    toggleExerciseComplete(exercise.id)
    if (!done) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 1400)
    }
  }

  const handleGuidedFinish = () => {
    if (!completedExerciseIds.has(exercise.id)) {
      toggleExerciseComplete(exercise.id)
    }
    if (nextId) {
      setTimeout(() => navigate(`/exercises/${nextId}`), 1200)
    } else {
      setGuidedMode(false)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 1400)
    }
  }

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-2xl mx-auto pb-10 relative">
        <button onClick={() => navigate(-1)} className="text-ink-400 dark:text-ink-300 text-sm font-medium mb-4">
          ← Буцах
        </button>

        <Card className="!p-0 overflow-hidden">
          <ExerciseMedia exercise={exercise} variant="hero" />
          <div className="p-6">
            <div className="flex items-center justify-between">
              <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">{exercise.name}</h1>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-ink-100 text-ink-500 dark:text-ink-300 shrink-0">
                {exercise.difficulty}
              </span>
            </div>
            <p className="text-ink-500 dark:text-ink-300 text-sm mt-2 leading-relaxed">{exercise.description}</p>

            <div className="grid grid-cols-3 gap-3 mt-5">
              <StatBox icon="⏱" label="Хугацаа" value={`${exercise.duration} мин`} />
              <StatBox icon="🔁" label="Багц" value={`${exercise.sets} x ${exercise.reps}`} />
              <StatBox icon="💪" label="Булчин" value={exercise.muscles.join(', ')} />
            </div>

            <div className="mt-6">
              <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-3">Заавар</h3>
              <ol className="space-y-2.5">
                {exercise.instructions.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-ink-700 dark:text-ink-100">
                    <span className="w-6 h-6 rounded-full bg-violet-100 text-violet-600 text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6">
              <AICoach gender={profile.gender} tip={exercise.coachTip} name="AI дасгалжуулагчийн зөвлөмж" />
            </div>

            {exercise.videoUrl && (
              <div className="mt-6">
                <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-3">Бичлэгээр үзэх</h3>
                <div className="rounded-xl2 overflow-hidden aspect-video bg-ink-100">
                  <iframe
                    src={exercise.videoUrl}
                    title={`${exercise.name} — заавар бичлэг`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {exercise.warnings.length > 0 && (
              <div className="mt-5 bg-amber-400/10 border border-amber-400/30 rounded-xl p-4">
                <p className="text-xs font-semibold text-amber-600 flex items-center gap-1.5">⚠️ Анхаарах зүйлс</p>
                <ul className="mt-2 space-y-1">
                  {exercise.warnings.map((w) => (
                    <li key={w} className="text-xs text-amber-700">• {w}</li>
                  ))}
                </ul>
              </div>
            )}

            {guidedMode ? (
              <div className="mt-7">
                <WorkoutTimer exercise={exercise} onFinishAllSets={handleGuidedFinish} onClose={() => setGuidedMode(false)} />
              </div>
            ) : (
              <div className="flex gap-3 mt-7">
                <Button size="lg" full onClick={() => setGuidedMode(true)}>
                  ⏱ Timer-ээр эхлүүлэх
                </Button>
                <Button variant={done ? 'secondary' : 'outline'} size="lg" onClick={handleDone}>
                  {done ? '✓' : 'Шууд дуусгах'}
                </Button>
              </div>
            )}
            {!guidedMode && nextId && (
              <Button variant="ghost" size="md" full className="mt-2" onClick={() => navigate(`/exercises/${nextId}`)}>
                Дараагийн дасгал руу шилжих →
              </Button>
            )}
          </div>
        </Card>

        <AnimatePresence>
          {showConfetti && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 pointer-events-none flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-2xl shadow-glow px-8 py-6 text-center"
              >
                <p className="text-4xl">🎉</p>
                <p className="font-display font-bold text-ink-900 dark:text-white mt-2">+10 EXP!</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppShell>
  )
}

function StatBox({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="bg-violet-50/60 rounded-xl p-3 text-center">
      <p>{icon}</p>
      <p className="font-display font-bold text-ink-900 dark:text-white text-xs mt-1 truncate">{value}</p>
      <p className="text-[10px] text-ink-300">{label}</p>
    </div>
  )
}
