import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import RingGauge from '../components/RingGauge'

const phases = [
  { label: 'Генетик мэдээллийг шинжилж байна...', icon: '🧬' },
  { label: 'Унтах горимыг үнэлж байна...', icon: '🌙' },
  { label: 'Дасгал хөдөлгөөнийг тооцож байна...', icon: '🏃' },
  { label: 'Хоолны дэглэмийг шинжилж байна...', icon: '🥗' },
  { label: 'Өсөлтийн оноог тооцоолж байна...', icon: '📊' },
]

const particles = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 3,
  duration: 4 + Math.random() * 4,
  size: 4 + Math.random() * 6,
}))

export default function Analysis() {
  const navigate = useNavigate()
  const { runAnalysis } = useApp()
  const [phaseIdx, setPhaseIdx] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let cancelled = false
    const MIN_DISPLAY_MS = 2600
    const startedAt = Date.now()

    const phaseTimer = setInterval(() => {
      setPhaseIdx((i) => (i < phases.length - 1 ? i + 1 : i))
    }, 900)

    const progressTimer = setInterval(() => {
      // caps below 100 until the real analysis (possibly an AI call) actually finishes
      setProgress((p) => Math.min(92, p + 2))
    }, 90)

    runAnalysis().then(() => {
      if (cancelled) return
      const elapsed = Date.now() - startedAt
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed)
      setTimeout(() => {
        if (cancelled) return
        setPhaseIdx(phases.length - 1)
        setProgress(100)
        setTimeout(() => {
          if (!cancelled) navigate('/results')
        }, 350)
      }, remaining)
    })

    return () => {
      cancelled = true
      clearInterval(phaseTimer)
      clearInterval(progressTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="min-h-screen bg-grad-primary flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, white 0%, transparent 40%)' }} />

      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-white/30"
          style={{ left: `${p.left}%`, width: p.size, height: p.size, bottom: -20 }}
          animate={{ y: ['0vh', '-100vh'], opacity: [0, 0.8, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      <div className="relative text-center max-w-md w-full">
        <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
          <RingGauge value={progress} size={160} stroke={6} colorFrom="#FFFFFF" colorTo="#DCEBFF" />
          <motion.div
            className="absolute w-24 h-24 rounded-full bg-white/10 backdrop-blur-xl border border-white/30 flex items-center justify-center text-4xl"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={phaseIdx}
                initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.5, rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                {phases[phaseIdx].icon}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </div>

        <h1 className="font-display font-extrabold text-2xl text-white mt-8">AI дүн шинжилгээ хийж байна</h1>

        <div className="h-8 mt-3">
          <AnimatePresence mode="wait">
            <motion.p
              key={phaseIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="text-white/80 text-sm"
            >
              {phases[phaseIdx].label}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-col gap-2 max-w-xs mx-auto text-left">
          {phases.map((p, i) => (
            <div key={p.label} className="flex items-center gap-3 text-xs">
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  i < phaseIdx ? 'bg-mint-400 text-white' : i === phaseIdx ? 'bg-white/30 text-white' : 'bg-white/10 text-white/40'
                }`}
              >
                {i < phaseIdx ? '✓' : i + 1}
              </span>
              <span className={i <= phaseIdx ? 'text-white/90' : 'text-white/35'}>{p.label.replace('...', '')}</span>
            </div>
          ))}
        </div>

        <p className="text-white/50 text-xs mt-6 tabular-nums">{progress}%</p>
      </div>
    </div>
  )
}
