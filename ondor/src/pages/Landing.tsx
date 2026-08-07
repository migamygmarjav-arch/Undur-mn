import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import Button from '../components/Button'
import Card from '../components/Card'
import RingGauge from '../components/RingGauge'
import HeightRuler from '../components/HeightRuler'
import PartnerCTA from '../components/PartnerCTA'
import { features, howItWorks, faqItems, pricingTiers } from '../data/content'
import { useState } from 'react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="bg-white dark:bg-ink-900 transition-colors">
      <NavBar />
      <Hero />
      <LogosStrip />
      <Features />
      <HowItWorks />
      <ScoreShowcase />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA navigate={navigate} />
      <PartnerCTA />
      <Footer />
    </div>
  )
}

function Hero() {
  const navigate = useNavigate()
  return (
    <section className="relative overflow-hidden bg-grad-mesh">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-24 md:pt-24 md:pb-32 grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
            AI-д тулгуурласан жинхэнэ хувийн зөвлөмж
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-ink-900 dark:text-white tracking-tight">
            Хүүхэд бүрийн <span className="bg-clip-text text-transparent bg-grad-primary">эрүүл өсөлтийг</span> ухаалгаар дэмжье
          </h1>
          <p className="mt-6 text-lg text-ink-500 dark:text-ink-300 leading-relaxed max-w-lg">
            ӨНДӨР нь унтах, хооллолт, дасгал хөдөлгөөний дадал зуршлыг тоглоомжуулалттайгаар
            тогтмолжуулж, таны биеийн байгалийн өсөлтийн потенциалыг дэмжихэд туслах AI платформ.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button size="lg" onClick={() => navigate('/register')}>
              Үнэгүй эхлэх →
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/login')}>
              Нэвтрэх
            </Button>
          </div>
          <p className="mt-5 text-xs text-ink-300">
            Өндөр нэмэгдэхийг баталгаажуулдаггүй. Эрүүл дадал зуршлыг дэмжих зорилготой.
          </p>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <div className="absolute -inset-8 bg-grad-primary opacity-20 blur-3xl rounded-full" aria-hidden />
          <Card className="relative animate-floaty !p-7 max-w-sm mx-auto">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs text-ink-300 font-medium">Өнөөдрийн оноо</p>
                <p className="font-display font-bold text-ink-900 dark:text-white">Батаа, 14 настай</p>
              </div>
              <span className="text-2xl">🔥 7</span>
            </div>
            <div className="flex items-center justify-center py-2">
              <RingGauge value={81} label="81" sublabel="Өсөлтийн оноо" size={150} />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <MiniStat icon="🌙" label="Унтах" value="92" />
              <MiniStat icon="🥗" label="Хоол" value="76" />
              <MiniStat icon="🏃" label="Идэвх" value="84" />
            </div>
          </Card>
          <motion.div
            className="absolute -left-6 -bottom-6 hidden sm:block"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Card className="!p-4 !rounded-2xl shadow-glow">
              <p className="text-xs font-semibold text-mint-500 flex items-center gap-1">✅ Даалгавар дууссан</p>
              <p className="text-xs text-ink-300 mt-0.5">+20 EXP</p>
            </Card>
          </motion.div>
        </motion.div>
      </div>
      <HeightRuler vertical={false} className="max-w-6xl mx-auto px-5 sm:px-8 pb-6 opacity-40" />
    </section>
  )
}

function MiniStat({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="bg-ink-50 rounded-xl py-2.5 px-1 bg-violet-50/60">
      <p className="text-sm">{icon}</p>
      <p className="font-display font-bold text-ink-900 dark:text-white text-sm mt-0.5">{value}</p>
      <p className="text-[10px] text-ink-300">{label}</p>
    </div>
  )
}

function LogosStrip() {
  return (
    <div className="border-y border-ink-100/70 bg-violet-50/40 py-6">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-ink-500 dark:text-ink-300">
        <span>🔒 Таны мэдээллийг хамгаалдаг</span>
        <span>🩺 Эмнэлгийн зөвлөгөөг орлохгүй, зөвхөн дэмжлэг</span>
        <span>🇲🇳 Монгол хэл дээр бүтээгдсэн</span>
      </div>
    </div>
  )
}

function Features() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
      <SectionHeading
        eyebrow="Боломжууд"
        title="Өсөлтийг дэмжих бүх хэрэгсэл нэг дор"
        desc="Асуулгаас эхлээд өдөр тутмын дадал зуршил хүртэл — таны хүүхдийн эрүүл хөгжлийг бүх талаас нь дэмжинэ."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
          >
            <Card className="h-full hover:shadow-glow hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-violet-100 flex items-center justify-center text-2xl mb-4">
                {f.icon}
              </div>
              <h3 className="font-display font-bold text-ink-900 dark:text-white text-lg">{f.title}</h3>
              <p className="text-ink-500 dark:text-ink-300 text-sm mt-2 leading-relaxed">{f.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section id="how" className="bg-grad-soft dark:bg-ink-800/40 py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Хэрхэн ажилладаг"
          title="4 энгийн алхамаар эхэл"
          desc="Бүртгүүлснээс хойш 5 минутын дотор хувийн төлөвлөгөөгөө аваарай."
        />
        <div className="grid md:grid-cols-4 gap-6 mt-14 relative">
          <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-200 to-transparent" />
          {howItWorks.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="w-12 h-12 rounded-full bg-grad-primary text-white font-display font-bold flex items-center justify-center relative z-10 mb-4">
                {s.step}
              </div>
              <h3 className="font-display font-bold text-ink-900 dark:text-white">{s.title}</h3>
              <p className="text-ink-500 dark:text-ink-300 text-sm mt-1.5 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ScoreShowcase() {
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-24 grid md:grid-cols-2 gap-14 items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeading
          eyebrow="AI дүн шинжилгээ"
          title="Хувийн өсөлтийн оноогоо мэд"
          desc="Унтах, хооллолт, дасгал хөдөлгөөний дадал зуршлыг тооцоолж, тодорхой ойлгомжтой оноогоор харуулна."
          align="left"
        />
        <ul className="mt-6 space-y-3">
          {['WHO стандарттай харьцуулсан персентиль', 'Давуу болон сайжруулах шаардлагатай тал', 'Өдөр бүр шинэчлэгддэг зөвлөмж'].map((t) => (
            <li key={t} className="flex items-start gap-3 text-sm text-ink-700 dark:text-ink-100">
              <span className="w-5 h-5 rounded-full bg-mint-400/20 text-mint-500 flex items-center justify-center shrink-0 mt-0.5">✓</span>
              {t}
            </li>
          ))}
        </ul>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <Card className="!p-8">
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col items-center">
              <RingGauge value={81} label="81" sublabel="Ерөнхий оноо" size={130} />
            </div>
            <div className="flex flex-col gap-3 justify-center">
              <ScoreRow label="Унтах" value={92} color="#7B5CF0" />
              <ScoreRow label="Хоолны дэглэм" value={76} color="#3D7CF7" />
              <ScoreRow label="Идэвх" value={84} color="#3FD08C" />
              <ScoreRow label="Дадал зуршил" value={79} color="#F79A1E" />
            </div>
          </div>
        </Card>
      </motion.div>
    </section>
  )
}

function ScoreRow({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-ink-500 dark:text-ink-300 font-medium">{label}</span>
        <span className="text-ink-900 dark:text-white font-semibold">{value}</span>
      </div>
      <div className="h-1.5 rounded-full bg-ink-100 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  )
}

function Testimonials() {
  const promises = [
    { icon: '🔬', title: 'Шинжлэх ухаанд суурилсан', desc: 'Унтах, хооллолт, дасгалын зөвлөмжүүд нь нийтээр хүлээн зөвшөөрөгдсөн эрүүл мэндийн зарчимд тулгуурладаг.' },
    { icon: '🚫', title: 'Хэт амлалт өгдөггүй', desc: 'Бид өндөр нэмэгдэхийг хэзээ ч баталгаажуулдаггүй — зөвхөн эрүүл дадал зуршлыг дэмждэг.' },
    { icon: '🔒', title: 'Мэдээллийг чинь хамгаалдаг', desc: 'Хүүхдийн мэдээлэл зөвшөөрөлгүйгээр гуравдагч этгээдэд дамжуулагдахгүй.' },
  ]
  return (
    <section className="bg-ink-900 py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="Бидний амлалт" title="Худал амлалт өгдөггүй" desc="" dark />
        <div className="grid md:grid-cols-3 gap-5 mt-12">
          {promises.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-xl2 p-6"
            >
              <span className="text-2xl">{p.icon}</span>
              <h3 className="font-display font-bold text-white text-base mt-3">{p.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed mt-2">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const navigate = useNavigate()
  return (
    <section id="pricing" className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
      <SectionHeading
        eyebrow="Үнэ"
        title="Хэрэгцээндээ тохирсон төлөвлөгөө сонго"
        desc="Урт хугацаа сонгох тусам сарын дундаж төлбөр багасна. Хэзээ ч цуцлах боломжтой."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
        {pricingTiers.map((p, i) => {
          const perMonth = Math.round(p.price / p.months)
          const highlighted = p.months === 6
          return (
            <Card key={p.months} className={`relative text-center ${highlighted ? '!border-violet-300 shadow-glow ring-2 ring-violet-200' : ''}`}>
              {highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-grad-primary text-white text-[11px] font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                  Их эрэлттэй
                </span>
              )}
              <p className="font-display font-bold text-ink-900 dark:text-white text-lg mt-2">{p.label}</p>
              <p className="mt-3 font-display font-extrabold text-2xl text-ink-900 dark:text-white">{p.price.toLocaleString()}₮</p>
              <p className="text-ink-300 text-xs mt-1">
                Сард ~{perMonth.toLocaleString()}₮
                {i > 0 && <span className="text-mint-500 font-semibold"> хямд</span>}
              </p>
              <Button
                full
                className="mt-5"
                size="md"
                variant={highlighted ? 'primary' : 'outline'}
                onClick={() => navigate('/register')}
              >
                Сонгох
              </Button>
            </Card>
          )
        })}
      </div>
      <div className="mt-6 text-center">
        <button onClick={() => navigate('/register')} className="text-sm font-semibold text-violet-600 underline underline-offset-4">
          эсвэл 7 хоногийг үнэгүй туршиж үзэх →
        </button>
      </div>
    </section>
  )
}

function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  return (
    <section id="faq" className="bg-grad-soft dark:bg-ink-800/40 py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="Түгээмэл асуулт" title="Мэдэх шаардлагатай зүйлс" desc="" />
        <div className="mt-10 space-y-3">
          {faqItems.map((item, i) => (
            <Card key={item.q} className="!p-0 overflow-hidden">
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <span className="font-display font-semibold text-ink-900 dark:text-white text-sm">{item.q}</span>
                <motion.span animate={{ rotate: openIdx === i ? 45 : 0 }} className="text-violet-500 text-xl shrink-0">
                  +
                </motion.span>
              </button>
              <motion.div
                initial={false}
                animate={{ height: openIdx === i ? 'auto' : 0 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-5 text-sm text-ink-500 dark:text-ink-300 leading-relaxed">{item.a}</p>
              </motion.div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTA({ navigate }: { navigate: (p: string) => void }) {
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
      <div className="relative overflow-hidden rounded-xl3 bg-grad-primary px-8 py-16 text-center">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, white 0%, transparent 40%)' }} />
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white relative">
          Өнөөдрөөс эхэл, ирээдүйгээ дэмж
        </h2>
        <p className="text-white/80 mt-3 max-w-lg mx-auto relative">
          5 минутын асуулга бөглөж, хувийн өсөлтийн төлөвлөгөөгөө үнэ төлбөргүй аваарай.
        </p>
        <Button size="lg" className="mt-8 !bg-white !text-violet-700 relative" onClick={() => navigate('/register')}>
          Үнэгүй эхлэх →
        </Button>
      </div>
    </section>
  )
}

function SectionHeading({
  eyebrow,
  title,
  desc,
  align = 'center',
  dark = false,
}: {
  eyebrow: string
  title: string
  desc: string
  align?: 'center' | 'left'
  dark?: boolean
}) {
  return (
    <div className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'text-left'}>
      <span className={`text-xs font-semibold tracking-wide uppercase ${dark ? 'text-violet-300' : 'text-violet-500'}`}>
        {eyebrow}
      </span>
      <h2 className={`font-display font-extrabold text-3xl sm:text-4xl mt-3 ${dark ? 'text-white' : 'text-ink-900 dark:text-white'}`}>
        {title}
      </h2>
      {desc && <p className={`mt-4 leading-relaxed ${dark ? 'text-white/70' : 'text-ink-500 dark:text-ink-300'}`}>{desc}</p>}
    </div>
  )
}
