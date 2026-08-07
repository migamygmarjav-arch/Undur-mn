import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Button from './Button'
import { onboardingSlides } from '../data/onboarding'

interface OnboardingModalProps {
  onDone: () => void
}

export default function OnboardingModal({ onDone }: OnboardingModalProps) {
  const [index, setIndex] = useState(0)
  const slide = onboardingSlides[index]
  const isLast = index === onboardingSlides.length - 1

  return (
    <div className="fixed inset-0 z-[100] bg-ink-900/60 backdrop-blur-sm flex items-center justify-center px-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white dark:bg-ink-800 rounded-xl3 shadow-glow max-w-sm w-full p-8 text-center relative overflow-hidden"
      >
        <button onClick={onDone} className="absolute top-4 right-4 text-ink-300 text-sm" aria-label="Алгасах">
          Алгасах
        </button>

        <div className="flex justify-center gap-1.5 mb-6">
          {onboardingSlides.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-violet-500' : 'w-1.5 bg-ink-100 dark:bg-white/10'}`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
          >
            <span className="text-5xl">{slide.emoji}</span>
            <h2 className="font-display font-extrabold text-xl text-ink-900 dark:text-white mt-4">{slide.title}</h2>
            <p className="text-ink-500 dark:text-ink-300 text-sm mt-2 leading-relaxed">{slide.desc}</p>
          </motion.div>
        </AnimatePresence>

        <Button
          size="lg"
          full
          className="mt-8"
          onClick={() => {
            if (isLast) onDone()
            else setIndex((i) => i + 1)
          }}
        >
          {isLast ? 'Эхлэх →' : 'Үргэлжлүүлэх'}
        </Button>
      </motion.div>
    </div>
  )
}
