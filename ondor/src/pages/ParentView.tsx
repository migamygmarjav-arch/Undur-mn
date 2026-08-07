import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Card from '../components/Card'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'
import { fetchParentSummary, type ParentSummary } from '../lib/parentService'

export default function ParentView() {
  const { isAuthenticated, authLoading, loginWithGoogle, firebaseConfigured } = useApp()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [summary, setSummary] = useState<ParentSummary | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleLookup(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setNotFound(false)
    const result = await fetchParentSummary(code)
    setSummary(result)
    setNotFound(!result)
    setLoading(false)
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-grad-soft dark:bg-ink-900">
        <div className="w-10 h-10 rounded-full border-4 border-violet-200 border-t-violet-600 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-grad-soft dark:bg-ink-900 py-10 px-5">
      <div className="max-w-lg mx-auto">
        <Link to="/" className="flex items-center gap-2 font-display font-extrabold text-xl text-ink-900 dark:text-white mb-6">
          <span className="w-8 h-8 rounded-xl bg-grad-primary flex items-center justify-center text-white text-sm">Ө</span>
          ӨНДӨР — Эцэг эхийн үзэх горим
        </Link>

        {!isAuthenticated ? (
          <Card className="text-center !py-10">
            <span className="text-3xl">👨‍👩‍👧</span>
            <h1 className="font-display font-bold text-xl text-ink-900 dark:text-white mt-3">Нэвтэрнэ үү</h1>
            <p className="text-ink-400 dark:text-ink-300 text-sm mt-2 max-w-xs mx-auto">
              Хүүхдийнхээ явцыг харахын тулд өөрийн Google акаунтаараа нэвтэрнэ үү (хүүхдийн акаунттай ижил
              байх шаардлагагүй).
            </p>
            <Button className="mt-5" onClick={loginWithGoogle} disabled={!firebaseConfigured}>
              🔵 Google-ээр нэвтрэх
            </Button>
          </Card>
        ) : (
          <>
            <Card>
              <h2 className="font-display font-bold text-ink-900 dark:text-white text-sm">Хүүхдийн кодыг оруулна уу</h2>
              <p className="text-xs text-ink-400 dark:text-ink-300 mt-1">
                Хүүхэд чинь Профайл хуудаснаасаа энэ кодыг олж, танд өгсөн байх ёстой.
              </p>
              <form onSubmit={handleLookup} className="flex gap-2 mt-3">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Код буулгах..."
                  className="flex-1 rounded-xl border border-ink-100 dark:border-white/10 dark:bg-ink-900 dark:text-white px-3 py-2.5 text-sm"
                />
                <Button type="submit" disabled={loading || !code.trim()}>
                  {loading ? '...' : 'Хайх'}
                </Button>
              </form>
              {notFound && <p className="text-xs text-coral-500 mt-2">Энэ кодтой хэрэглэгч олдсонгүй.</p>}
            </Card>

            {summary && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
                <Card className="bg-grad-primary !border-0 text-center !py-6">
                  <p className="text-white/70 text-xs">Өсөлтийн оноо</p>
                  <p className="font-display font-extrabold text-4xl text-white mt-1">{summary.growthScore ?? '—'}</p>
                </Card>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <SummaryStat label="Нас" value={`${summary.age}`} />
                  <SummaryStat label="Хүйс" value={summary.gender} />
                  <SummaryStat label="Өндөр" value={summary.height ? `${summary.height} см` : '—'} />
                  <SummaryStat label="Жин" value={summary.weight ? `${summary.weight} кг` : '—'} />
                  <SummaryStat label="Түвшин" value={`${summary.level}`} />
                  <SummaryStat label="Дараалал" value={`🔥 ${summary.streak} өдөр`} />
                  <SummaryStat label="Өнөөдрийн даалгавар" value={`${summary.todayMissionsDone}/${summary.todayMissionsTotal}`} />
                  <SummaryStat label="7 хоногийн дасгал" value={`${summary.weeklyExercises}/${summary.weeklyTarget}`} />
                </div>

                <p className="text-center text-[11px] text-ink-300 mt-4 max-w-sm mx-auto">
                  Энэ бол ерөнхий явцын хураангуй — асуулгын дэлгэрэнгүй хариулт, хувийн бусад мэдээлэл энд
                  харагдахгүй.
                </p>
              </motion.div>
            )}
          </>
        )}

        <button onClick={() => navigate('/')} className="w-full text-center text-ink-400 dark:text-ink-300 text-xs mt-6">
          ← Нүүр хуудас руу буцах
        </button>
      </div>
    </div>
  )
}

function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <Card className="!p-4">
      <p className="text-[11px] text-ink-300">{label}</p>
      <p className="font-display font-semibold text-ink-900 dark:text-white text-sm mt-0.5 capitalize">{value}</p>
    </Card>
  )
}
