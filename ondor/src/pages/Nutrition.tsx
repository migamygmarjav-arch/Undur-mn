import { useState } from 'react'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import { nutritionPlanForDay, nutritionBasics, growthVitamins } from '../data/nutrition'
import { dayPlans } from '../data/exercises'
import { unlockedDayCount } from '../lib/dayGating'
import { useApp } from '../context/AppContext'

export default function Nutrition() {
  const { completedExerciseIds, profile } = useApp()
  const unlocked = unlockedDayCount(profile, dayPlans.length)
  const visibleDayPlans = dayPlans.slice(0, unlocked)
  const activeDay = visibleDayPlans.find((d) => !d.exerciseIds.every((id) => completedExerciseIds.has(id)))?.day ?? unlocked
  const [day, setDay] = useState(activeDay)
  const plan = nutritionPlanForDay(day)

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-3xl mx-auto pb-10">
        <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">Хоол тэжээл</h1>
        <p className="text-ink-400 dark:text-ink-300 text-sm mt-1">Өдөр тутам хэрэглэвэл зохих калори, аминдэм, хоолны санаанууд</p>

        <div className="flex gap-2 mt-6 overflow-x-auto pb-2">
          {visibleDayPlans.map((d) => (
            <button
              key={d.day}
              onClick={() => setDay(d.day)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                day === d.day ? 'bg-violet-600 text-white border-violet-600' : 'bg-white dark:bg-ink-800 text-ink-500 dark:text-ink-300 border-ink-100 dark:border-white/10'
              }`}
            >
              Өдөр {d.day}
            </button>
          ))}
        </div>

        <Card className="mt-6 bg-grad-primary !border-0 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 90% 0%, white 0%, transparent 45%)' }} />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-white/70 text-xs font-medium">Өдөр {plan.day} — Зорилтот калори</p>
              <p className="font-display font-extrabold text-3xl text-white mt-1">{plan.targetCalories} ккал</p>
            </div>
            <span className="text-4xl">🥗</span>
          </div>
          <p className="relative text-white/80 text-xs mt-3 max-w-sm">{plan.tip}</p>
        </Card>

        <div className="grid sm:grid-cols-3 gap-4 mt-5">
          <NutrientCard icon="🥩" label="Уураг" value={plan.protein} />
          <NutrientCard icon="🦴" label="Кальци" value={plan.calcium} />
          <NutrientCard icon="☀️" label="D аминдэм" value={plan.vitaminD} />
        </div>

        <div className="mt-6">
          <h2 className="font-display font-bold text-lg text-ink-900 dark:text-white mb-3">Хоолны санаа</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {plan.meals.map((meal) => (
              <Card key={meal.meal}>
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm">{meal.meal}</h3>
                  <span className="text-xs text-ink-300">{meal.calories} ккал</span>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {meal.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ink-700 dark:text-ink-100">
                      <span className="text-mint-500 mt-0.5">•</span> {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="font-display font-bold text-lg text-ink-900 dark:text-white mb-3">Өсөлтөд чухал аминдэм, эрдэс бодис</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {growthVitamins.map((v) => (
              <Card key={v.name}>
                <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm">{v.name}</h3>
                <p className="text-xs text-ink-400 dark:text-ink-300 mt-1">{v.why}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {v.sources.map((s) => (
                    <span key={s} className="text-[11px] bg-violet-50 text-violet-600 px-2 py-1 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Card className="mt-6">
          <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm">Ерөнхий өдрийн зорилт</h3>
          <div className="grid sm:grid-cols-2 gap-3 mt-3 text-xs text-ink-500 dark:text-ink-300">
            <p>🔥 Калори: {nutritionBasics.calorieRange}</p>
            <p>💧 Ус: {nutritionBasics.water}</p>
          </div>
          <p className="text-[11px] text-ink-300 mt-4">
            Эдгээр зөвлөмж нь ерөнхий боловсролын зориулалттай бөгөөд хувь хүний эмнэлгийн зөвлөгөөг орлохгүй.
            Онцгой хоолны хэрэгцээтэй бол эмч, мэргэжилтэнтэй зөвлөлдөнө үү.
          </p>
        </Card>
      </div>
    </AppShell>
  )
}

function NutrientCard({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <Card className="!p-4">
      <p className="text-xl">{icon}</p>
      <p className="font-display font-bold text-ink-900 dark:text-white text-sm mt-2">{label}</p>
      <p className="text-xs text-ink-400 dark:text-ink-300 mt-1 leading-relaxed">{value}</p>
    </Card>
  )
}
