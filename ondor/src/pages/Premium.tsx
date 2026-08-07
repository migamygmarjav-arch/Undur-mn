import { useState } from 'react'
import { motion } from 'framer-motion'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'
import { pricingTiers } from '../data/content'

const perks = [
  { icon: '🧠', title: 'Хязгааргүй AI дүн шинжилгээ', desc: 'Хүссэн үедээ дахин дүн шинжилгээ хийлгэ' },
  { icon: '📏', title: 'Боломжит өндрийн хүрээ', desc: 'Генетик тооцоололд суурилсан хүрээгээ хараарай' },
  { icon: '📅', title: '30+ хоногийн бүрэн төлөвлөгөө', desc: 'Дасгал, хоол тэжээлийн өдөр тутмын хөтөлбөр' },
  { icon: '📊', title: 'Дэлгэрэнгүй тайлан', desc: 'Гүнзгий статистик, чиг хандлагын шинжилгээ' },
  { icon: '🏅', title: 'Premium тэмдэг', desc: 'Профайл дээрээ онцгой тэмдэг харуул' },
  { icon: '⚡', title: 'Тэргүүн ээлжийн шинэчлэл', desc: 'Шинэ боломжуудыг хамгийн түрүүнд ашигла' },
]

export default function Premium() {
  const { profile, subscribe, startTrial } = useApp()
  const [selected, setSelected] = useState(profile.planMonths ?? 6)

  if (profile.isPremium) {
    return (
      <AppShell>
        <div className="px-5 sm:px-8 pt-8 max-w-2xl mx-auto pb-14 text-center">
          <span className="text-4xl">✨</span>
          <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white mt-4">Та Premium хэрэглэгч байна</h1>
          <p className="text-ink-400 dark:text-ink-300 text-sm mt-2">
            {profile.trialActive
              ? '7 хоногийн үнэгүй туршилт идэвхтэй байна.'
              : `${profile.planMonths} сарын багц идэвхтэй байна.`}
          </p>
          <Card className="mt-8 text-left">
            <div className="grid sm:grid-cols-2 gap-4">
              {perks.map((p) => (
                <div key={p.title} className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center text-lg shrink-0">{p.icon}</span>
                  <div>
                    <p className="font-display font-bold text-ink-900 dark:text-white text-sm">{p.title}</p>
                    <p className="text-xs text-ink-400 dark:text-ink-300 mt-0.5">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-3xl mx-auto pb-14">
        <div className="text-center">
          <span className="text-xs font-semibold text-amber-500 bg-amber-400/15 px-3 py-1 rounded-full">✨ Premium</span>
          <h1 className="font-display font-extrabold text-3xl text-ink-900 dark:text-white mt-4">Бүх боломжийг нээ</h1>
          <p className="text-ink-400 dark:text-ink-300 text-sm mt-2 max-w-md mx-auto">
            {profile.name}, өсөлтийн аяллаа хамгийн бүрэн байдлаар дэмжье
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
          {pricingTiers.map((p) => {
            const perMonth = Math.round(p.price / p.months)
            const isSelected = selected === p.months
            return (
              <motion.button
                key={p.months}
                onClick={() => setSelected(p.months)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`relative text-center rounded-2xl border-2 p-4 transition-all ${
                  isSelected ? 'border-violet-500 bg-violet-50 shadow-soft' : 'border-ink-100 bg-white hover:border-violet-200'
                }`}
              >
                {p.months === 6 && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-grad-primary text-white text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap">
                    Санал болгож байна
                  </span>
                )}
                <p className="font-display font-bold text-ink-900 dark:text-white text-sm">{p.label}</p>
                <p className="font-display font-extrabold text-lg text-ink-900 dark:text-white mt-1">{p.price.toLocaleString()}₮</p>
                <p className="text-[10px] text-ink-300">Сард ~{perMonth.toLocaleString()}₮</p>
              </motion.button>
            )
          })}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-10">
          {perks.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className="flex items-start gap-4 h-full">
                <span className="w-11 h-11 rounded-xl bg-violet-100 flex items-center justify-center text-xl shrink-0">{p.icon}</span>
                <div>
                  <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm">{p.title}</h3>
                  <p className="text-xs text-ink-400 dark:text-ink-300 mt-1">{p.desc}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 max-w-sm mx-auto">
          <Button size="lg" full onClick={() => subscribe(selected)}>
            {pricingTiers.find((p) => p.months === selected)?.price.toLocaleString()}₮ — Premium болох
          </Button>
          <button onClick={startTrial} className="w-full text-center text-sm font-semibold text-violet-600 underline underline-offset-4 mt-4">
            эсвэл 7 хоногийг үнэгүй туршиж үзэх →
          </button>
          <p className="text-center text-xs text-ink-300 mt-3">Жишээ (demo) төлбөрийн дэлгэц. Хэзээ ч цуцлах боломжтой.</p>
        </div>
      </div>
    </AppShell>
  )
}
