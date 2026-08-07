import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'
import RingGauge from '../components/RingGauge'
import DnaHelix from '../components/DnaHelix'

export default function Results() {
  const { result, profile, resultIsAIPowered } = useApp()
  const navigate = useNavigate()

  useEffect(() => {
    if (!result) navigate('/questionnaire')
  }, [result, navigate])

  if (!result) return null

  return (
    <div className="min-h-screen bg-grad-soft py-10 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <span className="text-xs font-semibold text-violet-600 bg-violet-100 px-3 py-1 rounded-full">Дүн шинжилгээ дууслаа</span>
          <h1 className="font-display font-extrabold text-3xl text-ink-900 dark:text-white mt-4">
            {profile.name}, чиний өсөлтийн тайлан бэлэн боллоо
          </h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
          <Card className="text-center !py-10 bg-grad-primary !border-0 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 85% 10%, white 0%, transparent 45%)' }} />
            <div className="relative flex justify-center">
              <RingGauge value={result.growthScore} label={String(result.growthScore)} sublabel="Өсөлтийн оноо" size={180} colorFrom="#FFFFFF" colorTo="#DCEBFF" />
            </div>
            <p className="relative text-white/85 text-sm mt-4 max-w-sm mx-auto">
              WHO стандартаар <span className="font-semibold text-white">{result.percentile}-р персентильд</span> байна.
              Энэ нь эмнэлгийн онош биш, ерөнхий чиг хандлагын үнэлгээ юм.
            </p>
          </Card>
        </motion.div>

        <Card className="mt-6 !p-0 overflow-hidden">
          <div className="flex items-center justify-between px-6 pt-5">
            <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm">Генетик тооцоолол</h3>
            <span className="text-[11px] text-ink-300">🖱️ Чирж эргүүлж болно</span>
          </div>
          <DnaHelix height={260} />
        </Card>

        <div className="grid sm:grid-cols-2 gap-5 mt-6">
          <Card>
            <p className="text-xs text-ink-300 font-medium">Одоогийн өндөр</p>
            <p className="font-display font-extrabold text-3xl text-ink-900 dark:text-white mt-1">{result.currentHeight} см</p>
          </Card>
          {profile.isPremium ? (
            <Card>
              <p className="text-xs text-ink-300 font-medium">Боломжит өндрийн хүрээ*</p>
              <p className="font-display font-extrabold text-3xl text-ink-900 dark:text-white mt-1">
                {result.potentialLow}–{result.potentialHigh} см
              </p>
              <p className="text-[11px] text-ink-300 mt-1">*Генетик тооцоолол, баталгаа биш</p>
            </Card>
          ) : (
            <Card className="relative overflow-hidden">
              <p className="text-xs text-ink-300 font-medium">Боломжит өндрийн хүрээ*</p>
              <p className="font-display font-extrabold text-3xl text-ink-900 dark:text-white mt-1 blur-sm select-none">
                {result.potentialLow}–{result.potentialHigh} см
              </p>
              <div className="absolute inset-0 bg-white/55 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2 px-4 text-center">
                <span className="text-lg">🔒</span>
                <Button size="md" onClick={() => navigate('/premium')}>
                  Premium-ээр нээх
                </Button>
              </div>
            </Card>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <ScoreMini label="Унтах" value={result.sleepScore} />
          <ScoreMini label="Хоол" value={result.nutritionScore} />
          <ScoreMini label="Идэвх" value={result.activityScore} />
          <ScoreMini label="Дадал" value={result.habitScore} />
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mt-6">
          <Card>
            <h3 className="font-display font-bold text-ink-900 dark:text-white flex items-center gap-2">
              <span className="text-mint-500">💪</span> Давуу тал
            </h3>
            <ul className="mt-3 space-y-2">
              {result.strengths.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-ink-700 dark:text-ink-100">
                  <span className="text-mint-500 mt-0.5">✓</span> {s}
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="font-display font-bold text-ink-900 dark:text-white flex items-center gap-2">
              <span className="text-amber-500">🎯</span> Сайжруулах тал
            </h3>
            <ul className="mt-3 space-y-2">
              {result.weaknesses.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-ink-700 dark:text-ink-100">
                  <span className="text-amber-500 mt-0.5">•</span> {s}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card className="mt-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-display font-bold text-ink-900 dark:text-white flex items-center gap-2">
              <span>🤖</span> AI зөвлөмж
            </h3>
            {resultIsAIPowered ? (
              <span className="text-[10px] font-semibold bg-mint-400/20 text-mint-600 px-2.5 py-1 rounded-full">
                ✓ Claude AI-аар үүсгэсэн
              </span>
            ) : (
              <span className="text-[10px] font-semibold bg-ink-100 dark:bg-white/10 text-ink-400 dark:text-ink-300 px-2.5 py-1 rounded-full">
                Дүрэмд суурилсан
              </span>
            )}
          </div>
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            {result.advice.map((a) => (
              <div key={a} className="bg-violet-50 dark:bg-violet-500/10 rounded-xl p-3.5 text-sm text-violet-800 dark:text-violet-200">
                {a}
              </div>
            ))}
          </div>
        </Card>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Button size="lg" full onClick={() => navigate('/dashboard')}>
            Хяналтын самбар руу очих →
          </Button>
        </div>
        <p className="text-center text-xs text-ink-300 mt-4 max-w-md mx-auto">
          Энэхүү тайлан нь эмнэлгийн зөвлөгөө биш бөгөөд өндөр нэмэгдэхийг баталгаажуулдаггүй.
          Зорилго нь эрүүл дадал зуршлыг дэмжих явдал юм.
        </p>
      </div>
    </div>
  )
}

function ScoreMini({ label, value }: { label: string; value: number }) {
  return (
    <Card className="!p-4 text-center">
      <RingGauge value={value} label={String(value)} size={72} stroke={7} />
      <p className="text-xs text-ink-400 dark:text-ink-300 mt-2 font-medium">{label}</p>
    </Card>
  )
}
