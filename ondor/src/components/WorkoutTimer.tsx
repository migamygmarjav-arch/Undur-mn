import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Button from './Button'
import type { Exercise } from '../types'

interface WorkoutTimerProps {
  exercise: Exercise
  onFinishAllSets: () => void
  onClose: () => void
}

const REST_SECONDS = 20

function parseWorkSeconds(reps: string): number | null {
  const match = reps.match(/(\d+)\s*секунд/)
  return match ? parseInt(match[1], 10) : null
}

type Phase = 'work' | 'rest' | 'done'

export default function WorkoutTimer({ exercise, onFinishAllSets, onClose }: WorkoutTimerProps) {
  const workSeconds = parseWorkSeconds(exercise.reps)
  const [setIndex, setSetIndex] = useState(1)
  const [phase, setPhase] = useState<Phase>('work')
  const [secondsLeft, setSecondsLeft] = useState(workSeconds ?? 0)
  const finishedRef = useRef(false)

  const isLastSet = setIndex >= exercise.sets

  useEffect(() => {
    if (phase === 'done') return undefined
    if (phase === 'work' && workSeconds === null) return undefined // rep-based: wait for manual button

    setSecondsLeft(phase === 'work' ? workSeconds ?? 0 : REST_SECONDS)
    const interval = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(interval)
          advance()
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, setIndex])

  function advance() {
    if (phase === 'work') {
      if (isLastSet) {
        setPhase('done')
      } else {
        setPhase('rest')
      }
    } else if (phase === 'rest') {
      setSetIndex((i) => i + 1)
      setPhase('work')
    }
  }

  useEffect(() => {
    if (phase === 'done' && !finishedRef.current) {
      finishedRef.current = true
      onFinishAllSets()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  const progressPct =
    phase === 'work' && workSeconds
      ? ((workSeconds - secondsLeft) / workSeconds) * 100
      : phase === 'rest'
      ? ((REST_SECONDS - secondsLeft) / REST_SECONDS) * 100
      : 100

  return (
    <div className="rounded-xl2 bg-grad-primary p-6 text-center text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle at 85% 10%, white 0%, transparent 45%)' }}
      />
      <button onClick={onClose} className="absolute top-4 right-4 text-white/70 text-sm">
        ✕
      </button>

      <div className="relative">
        <p className="text-xs font-semibold text-white/70">
          Багц {setIndex}/{exercise.sets}
        </p>

        <AnimatePresence mode="wait">
          {phase !== 'done' && (
            <motion.div
              key={phase + setIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="my-4"
            >
              {phase === 'work' && workSeconds !== null && (
                <>
                  <p className="font-display font-extrabold text-6xl tabular-nums">{secondsLeft}</p>
                  <p className="text-white/80 text-sm mt-2">секунд — дасгалаа хий</p>
                </>
              )}
              {phase === 'work' && workSeconds === null && (
                <>
                  <p className="font-display font-extrabold text-3xl">{exercise.reps}</p>
                  <p className="text-white/80 text-sm mt-2">хийгээд дуусахад дараах товчийг дар</p>
                </>
              )}
              {phase === 'rest' && (
                <>
                  <p className="text-xs uppercase tracking-wide text-white/70 mb-1">Амраарай</p>
                  <p className="font-display font-extrabold text-6xl tabular-nums">{secondsLeft}</p>
                  <p className="text-white/80 text-sm mt-2">секундын дараа дараагийн багц эхэлнэ</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {phase === 'done' && (
          <div className="my-4">
            <p className="text-4xl">🎉</p>
            <p className="font-display font-bold text-xl mt-2">Бүх багц дууслаа!</p>
          </div>
        )}

        {phase !== 'done' && (
          <div className="h-1.5 rounded-full bg-white/20 overflow-hidden max-w-xs mx-auto mb-4">
            <div className="h-full bg-white rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
          </div>
        )}

        {phase === 'work' && workSeconds === null && (
          <Button className="!bg-white !text-violet-700" onClick={advance}>
            Багц дууслаа →
          </Button>
        )}
        {phase === 'rest' && (
          <button onClick={advance} className="text-xs text-white/70 underline underline-offset-4">
            Алгасах
          </button>
        )}
      </div>
    </div>
  )
}
