import { useState, useEffect, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Button from '../components/Button'
import ProgressBar from '../components/ProgressBar'
import { useApp } from '../context/AppContext'
import { trackEvent, AnalyticsEvents } from '../lib/analytics'
import type { QuestionnaireData } from '../types'

type FieldKey = keyof QuestionnaireData

interface StepDef {
  key: FieldKey
  question: string
  sub?: string
  kind: 'choice' | 'multi' | 'number' | 'time'
  options?: string[]
  unit?: string
  min?: number
  max?: number
}

const steps: StepDef[] = [
  { key: 'age', question: 'Чи хэдэн настай вэ?', kind: 'number', unit: 'нас', min: 10, max: 18 },
  { key: 'gender', question: 'Чиний хүйс?', kind: 'choice', options: ['эрэгтэй', 'эмэгтэй'] },
  { key: 'height', question: 'Одоогийн өндөр чинь хэд вэ?', kind: 'number', unit: 'см', min: 100, max: 200 },
  { key: 'weight', question: 'Одоогийн жин чинь хэд вэ?', kind: 'number', unit: 'кг', min: 20, max: 120 },
  { key: 'fatherHeight', question: 'Аавын чинь өндөр хэд вэ?', sub: 'Генетик потенциалыг тооцоход хэрэгтэй', kind: 'number', unit: 'см', min: 140, max: 210 },
  { key: 'motherHeight', question: 'Ээжийн чинь өндөр хэд вэ?', kind: 'number', unit: 'см', min: 130, max: 195 },
  { key: 'sleepTime', question: 'Ихэвчлэн хэдэн цагт унтдаг вэ?', kind: 'choice', options: ['21:00', '22:00', '23:00', '00:00', '00:00-с хойш'] },
  { key: 'sleepDuration', question: 'Дунджаар хэдэн цаг унтдаг вэ?', kind: 'number', unit: 'цаг', min: 4, max: 12 },
  {
    key: 'exerciseFrequency',
    question: 'Долоо хоногт хэдэн удаа дасгал хийдэг вэ?',
    kind: 'choice',
    options: ['Өдөр бүр', '4-6 удаа/долоо хоног', '2-3 удаа/долоо хоног', 'Ховор', 'Бараг үгүй'],
  },
  {
    key: 'exerciseType',
    question: 'Ямар төрлийн дасгал илүү таалагддаг вэ?',
    sub: 'Олон сонголт хийж болно',
    kind: 'multi',
    options: ['Сунгалт', 'Үсрэлт', 'Хөл бөмбөг', 'Гүйлт', 'Усанд сэлэлт', 'Йога', 'Бөх', 'Бусад спорт'],
  },
  {
    key: 'nutrition',
    question: 'Долоо хоногт байнга иддэг хоол хүнс?',
    sub: 'Олон сонголт хийж болно',
    kind: 'multi',
    options: ['Сүү, сүүн бүтээгдэхүүн', 'Өндөг', 'Загас', 'Мах', 'Хүнсний ногоо', 'Жимс', 'Самар', 'Будаа/талх'],
  },
  { key: 'waterIntake', question: 'Өдөрт дунджаар хэдэн литр ус уудаг вэ?', kind: 'number', unit: 'л', min: 0, max: 5 },
  {
    key: 'sunlightExposure',
    question: 'Гадаа нарны гэрэлтэй хэр удаан харьцдаг вэ?',
    kind: 'choice',
    options: ['Өдөр бүр', 'Их', 'Дунд зэрэг', 'Бага', 'Бараг үгүй'],
  },
  { key: 'screenTime', question: 'Өдөрт дунджаар хэдэн цаг дэлгэц ашигладаг вэ?', kind: 'number', unit: 'цаг', min: 0, max: 14 },
  {
    key: 'dailyActivity',
    question: 'Өдрийн ихэнх цагийг хэрхэн өнгөрөөдөг вэ?',
    kind: 'choice',
    options: ['Идэвхтэй хөдөлгөөнтэй', 'Дунд зэрэг хөдөлгөөнтэй', 'Ихэвчлэн суудаг'],
  },
  {
    key: 'goal',
    question: 'Чиний гол зорилго юу вэ?',
    kind: 'choice',
    options: ['Эрүүл өсөлтийг дэмжих', 'Дадал зуршил сайжруулах', 'Илүү идэвхтэй болох', 'Зөв хооллолт'],
  },
]

export default function Questionnaire() {
  const navigate = useNavigate()
  const { questionnaire, updateQuestionnaire } = useApp()
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    trackEvent(AnalyticsEvents.QUESTIONNAIRE_STARTED)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const step = steps[index]
  const value = questionnaire[step.key]
  const progress = ((index + 1) / steps.length) * 100

  const goNext = () => {
    if (index === steps.length - 1) {
      trackEvent(AnalyticsEvents.QUESTIONNAIRE_COMPLETED)
      navigate('/paywall')
      return
    }
    setDirection(1)
    setIndex((i) => i + 1)
  }

  const goBack = () => {
    if (index === 0) {
      navigate(-1)
      return
    }
    setDirection(-1)
    setIndex((i) => i - 1)
  }

  const isAnswered = () => {
    if (step.kind === 'multi') return Array.isArray(value) && value.length > 0
    return value !== null && value !== undefined && value !== ''
  }

  return (
    <div className="min-h-screen bg-grad-soft flex flex-col">
      <div className="max-w-xl mx-auto w-full px-5 sm:px-8 pt-8">
        <div className="flex items-center gap-4">
          <button onClick={goBack} className="w-10 h-10 rounded-xl bg-white shadow-soft flex items-center justify-center text-ink-500 dark:text-ink-300 shrink-0">
            ←
          </button>
          <ProgressBar value={progress} />
          <span className="text-xs text-ink-300 font-medium shrink-0 w-10 text-right">
            {index + 1}/{steps.length}
          </span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-5 sm:px-8 py-10">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step.key}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 40 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl"
          >
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink-900 dark:text-white text-center leading-snug">
              {step.question}
            </h1>
            {step.sub && <p className="text-center text-ink-400 dark:text-ink-300 text-sm mt-2">{step.sub}</p>}

            <div className="mt-10">
              {step.kind === 'choice' && (
                <div className="grid gap-3">
                  {step.options!.map((opt) => (
                    <OptionButton
                      key={opt}
                      label={opt}
                      selected={value === opt}
                      onClick={() => {
                        updateQuestionnaire({ [step.key]: opt } as Partial<QuestionnaireData>)
                      }}
                    />
                  ))}
                </div>
              )}

              {step.kind === 'multi' && (
                <div className="grid grid-cols-2 gap-3">
                  {step.options!.map((opt) => {
                    const arr = (value as string[]) || []
                    const selected = arr.includes(opt)
                    return (
                      <OptionButton
                        key={opt}
                        label={opt}
                        selected={selected}
                        onClick={() => {
                          const next = selected ? arr.filter((o) => o !== opt) : [...arr, opt]
                          updateQuestionnaire({ [step.key]: next } as Partial<QuestionnaireData>)
                        }}
                      />
                    )
                  })}
                </div>
              )}

              {step.kind === 'number' && (
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-5">
                    <RoundStepper
                      onClick={() =>
                        updateQuestionnaire({
                          [step.key]: Math.max(step.min ?? 0, ((value as number) || step.min || 0) - 1),
                        } as Partial<QuestionnaireData>)
                      }
                    >
                      −
                    </RoundStepper>
                    <div className="font-display font-extrabold text-5xl text-ink-900 dark:text-white w-32 text-center tabular-nums">
                      {(value as number) ?? step.min}
                    </div>
                    <RoundStepper
                      onClick={() =>
                        updateQuestionnaire({
                          [step.key]: Math.min(step.max ?? 999, ((value as number) || step.min || 0) + 1),
                        } as Partial<QuestionnaireData>)
                      }
                    >
                      +
                    </RoundStepper>
                  </div>
                  <p className="text-ink-400 dark:text-ink-300 text-sm mt-4">{step.unit}</p>
                  <input
                    type="range"
                    min={step.min}
                    max={step.max}
                    value={(value as number) ?? step.min}
                    onChange={(e) => updateQuestionnaire({ [step.key]: Number(e.target.value) } as Partial<QuestionnaireData>)}
                    className="w-full max-w-xs mt-6 accent-violet-500"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="max-w-xl mx-auto w-full px-5 sm:px-8 pb-10">
        <Button size="lg" full disabled={!isAnswered()} onClick={goNext}>
          {index === steps.length - 1 ? 'Дуусгах →' : 'Үргэлжлүүлэх'}
        </Button>
      </div>
    </div>
  )
}

function OptionButton({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-medium text-sm transition-all ${
        selected
          ? 'border-violet-500 bg-violet-50 text-violet-700 shadow-soft'
          : 'border-ink-100 bg-white text-ink-700 dark:text-ink-100 hover:border-violet-200'
      }`}
    >
      <span className="flex items-center justify-between">
        {label}
        {selected && <span className="text-violet-500">✓</span>}
      </span>
    </button>
  )
}

function RoundStepper({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-12 h-12 rounded-full bg-white border-2 border-violet-200 text-violet-600 text-2xl font-bold flex items-center justify-center hover:bg-violet-50 active:scale-95 transition-all"
    >
      {children}
    </button>
  )
}
