import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Card from '../components/Card'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'
import { pricingTiers } from '../data/content'

export default function Paywall() {
  const navigate = useNavigate()
  const { profile, subscribe, startTrial } = useApp()
  const [selected, setSelected] = useState(6)

  const choosePlan = (months: number) => {
    subscribe(months)
    navigate('/analysis')
  }

  const chooseTrial = () => {
    startTrial()
    navigate('/analysis')
  }

  return (
    <div className="min-h-screen bg-grad-soft flex items-center justify-center px-5 py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
        <div className="text-center mb-8">
          <span className="text-3xl">🎉</span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink-900 dark:text-white mt-3">
            {profile.name}, асуулга амжилттай бөглөгдлөө!
          </h1>
          <p className="text-ink-400 dark:text-ink-300 text-sm mt-2">
            Хувийн AI дүн шинжилгээ, боломжит өндрийн хүрээ, өдөр тутмын төлөвлөгөөгөө авахын тулд төлөвлөгөө сонго
          </p>
        </div>

        <Card className="!p-5">
          <div className="grid grid-cols-2 gap-3">
            {pricingTiers.map((p) => {
              const perMonth = Math.round(p.price / p.months)
              const isSelected = selected === p.months
              return (
                <button
                  key={p.months}
                  onClick={() => setSelected(p.months)}
                  className={`relative text-left rounded-2xl border-2 p-4 transition-all ${
                    isSelected ? 'border-violet-500 bg-violet-50 shadow-soft' : 'border-ink-100 bg-white hover:border-violet-200'
                  }`}
                >
                  {p.months === 6 && (
                    <span className="absolute -top-2.5 right-3 bg-grad-primary text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      Санал болгож байна
                    </span>
                  )}
                  <p className="font-display font-bold text-ink-900 dark:text-white">{p.label}</p>
                  <p className="font-display font-extrabold text-xl text-ink-900 dark:text-white mt-1">{p.price.toLocaleString()}₮</p>
                  <p className="text-[11px] text-ink-300 mt-0.5">Сард ~{perMonth.toLocaleString()}₮</p>
                </button>
              )
            })}
          </div>

          <Button size="lg" full className="mt-5" onClick={() => choosePlan(selected)}>
            {pricingTiers.find((p) => p.months === selected)?.price.toLocaleString()}₮ — Төлбөр төлөх
          </Button>
          <p className="text-center text-[11px] text-ink-300 mt-2">
            Энэ бол жишээ (demo) төлбөрийн дэлгэц — жинхэнэ төлбөрийн систем холбогдоогүй болно.
          </p>
        </Card>

        <div className="text-center mt-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px bg-ink-200 flex-1" />
            <span className="text-xs text-ink-300">эсвэл</span>
            <div className="h-px bg-ink-200 flex-1" />
          </div>
          <button
            onClick={chooseTrial}
            className="text-sm font-semibold text-violet-600 underline underline-offset-4"
          >
            7 хоногийг үнэгүй туршиж үзэх →
          </button>
          <p className="text-xs text-ink-300 mt-2 max-w-xs mx-auto">
            Картын мэдээлэл шаардахгүй. 7 хоногийн дараа үргэлжлүүлэхийг хүсвэл төлбөрийн төлөвлөгөө сонгоно.
          </p>
        </div>
      </motion.div>
    </div>
  )
}
