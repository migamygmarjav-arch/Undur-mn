import { useState, useEffect } from 'react'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'
import { exercises, dayPlans } from '../data/exercises'
import { achievementDefs } from '../data/content'
import { pricingTiers } from '../data/content'
import {
  loadGamificationConfig,
  saveGamificationConfig,
  defaultGamificationConfig,
  type GamificationConfig,
} from '../lib/gamificationConfigService'
import type { Mission } from '../types'

type Tab = 'overview' | 'exercises' | 'missions' | 'achievements' | 'pricing' | 'settings'

export default function Admin() {
  const { isAdmin } = useApp()
  const [tab, setTab] = useState<Tab>('overview')

  if (!isAdmin) {
    return (
      <AppShell>
        <div className="px-5 sm:px-8 pt-8 max-w-md mx-auto pb-14 text-center">
          <span className="text-4xl">🔒</span>
          <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white mt-4">Хандах эрхгүй</h1>
          <p className="text-ink-400 dark:text-ink-300 text-sm mt-2">
            Энэ хуудас зөвхөн админ эрхтэй Google акаунтад нээлттэй.
          </p>
        </div>
      </AppShell>
    )
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Тойм' },
    { key: 'exercises', label: 'Дасгал' },
    { key: 'missions', label: 'Даалгавар' },
    { key: 'achievements', label: 'Амжилт' },
    { key: 'pricing', label: 'Үнэ' },
    { key: 'settings', label: '⚙️ Тохиргоо' },
  ]

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-5xl mx-auto pb-14">
        <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">Админ панел</h1>
        <Card className="mt-3 !py-3 !px-4 bg-amber-400/10 border-amber-400/30">
          <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
            ⚠️ Энэ бол <strong>demo админ панел</strong>. Backend байхгүй тул зөвхөн энэ browser сешн дэх
            өгөгдлийг харуулна — бодит олон хэрэглэгчийн удирдлага хийхийн тулд Firebase/backend холбох
            шаардлагатай.
          </p>
        </Card>

        <div className="flex gap-2 mt-6 overflow-x-auto pb-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                tab === t.key
                  ? 'bg-violet-600 text-white border-violet-600'
                  : 'bg-white dark:bg-ink-800 text-ink-500 dark:text-ink-300 border-ink-100 dark:border-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {tab === 'overview' && <Overview />}
          {tab === 'exercises' && <ExercisesTab />}
          {tab === 'missions' && <MissionsTab />}
          {tab === 'achievements' && <AchievementsTab />}
          {tab === 'pricing' && <PricingTab />}
          {tab === 'settings' && <SettingsTab />}
        </div>
      </div>
    </AppShell>
  )
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <Card className="!py-5 text-center">
      <p className="font-display font-extrabold text-2xl text-ink-900 dark:text-white tabular-nums">{value}</p>
      <p className="text-xs text-ink-400 dark:text-ink-300 mt-1">{label}</p>
    </Card>
  )
}

function Overview() {
  const { profile, missions, achievements, result, questionnaireDone } = useApp()
  const doneMissions = missions.filter((m) => m.done).length

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard label="Нийт дасгал" value={exercises.length} />
        <StatCard label="Өдрийн төлөвлөгөө" value={dayPlans.length} />
        <StatCard label="Амжилтын төрөл" value={achievementDefs.length} />
        <StatCard label="Идэвхтэй сешн" value={1} />
      </div>

      <Card>
        <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-4">
          Одоогийн хэрэглэгчийн сешн (энэ browser)
        </h3>
        <div className="grid sm:grid-cols-3 gap-3 text-sm">
          <Row label="Нэр" value={profile.name} />
          <Row label="И-мэйл" value={profile.email || '—'} />
          <Row label="Насс" value={profile.age ? String(profile.age) : '—'} />
          <Row label="Асуулга бөглөсөн" value={questionnaireDone ? 'Тийм' : 'Үгүй'} />
          <Row label="Өсөлтийн оноо" value={result ? String(result.growthScore) : '—'} />
          <Row label="Түвшин / EXP" value={`${profile.level} / ${profile.exp}`} />
          <Row label="Дараалал" value={`${profile.streak} өдөр`} />
          <Row label="Даалгавар" value={`${doneMissions}/${missions.length}`} />
          <Row label="Premium" value={profile.isPremium ? (profile.trialActive ? 'Туршилт' : `${profile.planMonths} сар`) : 'Үгүй'} />
        </div>
      </Card>

      <Card>
        <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-4">Амжилтын явц (энэ сешн)</h3>
        <div className="space-y-2">
          {achievements.map((a) => (
            <div key={a.id} className="flex items-center justify-between text-xs">
              <span className="text-ink-500 dark:text-ink-300">{a.title}</span>
              <span className="text-ink-900 dark:text-white font-semibold tabular-nums">
                {a.progress}/{a.goal} {a.unlocked && '✓'}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-ink-50 dark:bg-white/5 rounded-lg px-3 py-2">
      <p className="text-[10px] text-ink-300">{label}</p>
      <p className="text-ink-900 dark:text-white font-medium truncate">{value}</p>
    </div>
  )
}

function ExercisesTab() {
  const [query, setQuery] = useState('')
  const filtered = exercises.filter((e) => e.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <Card>
      <div className="flex items-center justify-between gap-4 mb-4">
        <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm">
          Дасгалын сан ({exercises.length})
        </h3>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Хайх..."
          className="rounded-xl border border-ink-100 dark:border-white/10 dark:bg-ink-900 dark:text-white px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-violet-300 w-40"
        />
      </div>
      <div className="max-h-96 overflow-y-auto">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-white dark:bg-ink-800">
            <tr className="text-left text-ink-300 border-b border-ink-100 dark:border-white/10">
              <th className="py-2 pr-2">Нэр</th>
              <th className="py-2 pr-2">Ангилал</th>
              <th className="py-2 pr-2">Түвшин</th>
              <th className="py-2 pr-2">Хугацаа</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 100).map((e) => (
              <tr key={e.id} className="border-b border-ink-100/50 dark:border-white/5">
                <td className="py-2 pr-2 text-ink-900 dark:text-white font-medium">
                  {e.emoji} {e.name}
                </td>
                <td className="py-2 pr-2 text-ink-500 dark:text-ink-300">{e.category}</td>
                <td className="py-2 pr-2 text-ink-500 dark:text-ink-300">{e.difficulty}</td>
                <td className="py-2 pr-2 text-ink-500 dark:text-ink-300">{e.duration} мин</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="text-center text-ink-300 py-8 text-xs">Олдсонгүй</p>}
      </div>
      <p className="text-[11px] text-ink-300 mt-3">
        Уншихад зориулагдсан жагсаалт — засварлах/устгах бол backend холбогдсоны дараа боломжтой болно.
      </p>
    </Card>
  )
}

function MissionsTab() {
  const { missions, toggleMission } = useApp()
  const [draftTitle, setDraftTitle] = useState('')
  const [customMissions, setCustomMissions] = useState<Mission[]>([])

  const addMission = () => {
    if (!draftTitle.trim()) return
    const m: Mission = {
      id: `custom-${Date.now()}`,
      title: draftTitle.trim(),
      desc: 'Админ панелаас нэмэгдсэн даалгавар',
      exp: 15,
      icon: '⭐',
      done: false,
    }
    setCustomMissions((prev) => [...prev, m])
    setDraftTitle('')
  }

  return (
    <div className="flex flex-col gap-5">
      <Card>
        <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-4">
          Өнөөдрийн даалгавар ({missions.length})
        </h3>
        <div className="space-y-2">
          {missions.map((m) => (
            <div key={m.id} className="flex items-center justify-between text-xs bg-ink-50 dark:bg-white/5 rounded-lg px-3 py-2">
              <span className="text-ink-900 dark:text-white">
                {m.icon} {m.title}
              </span>
              <span className="text-ink-400">+{m.exp} EXP {m.done && '✓'}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-2">Шинэ даалгавар нэмэх</h3>
        <p className="text-[11px] text-ink-300 mb-3">
          Энэ жишээ нь backend-той болсны дараа бүх хэрэглэгчид харагдах CRUD ямар байхыг харуулна —
          одоогоор зөвхөн энэ сешнд нэмэгдэнэ.
        </p>
        <div className="flex gap-2">
          <input
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            placeholder="Даалгаврын нэр..."
            className="flex-1 rounded-xl border border-ink-100 dark:border-white/10 dark:bg-ink-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
          />
          <Button size="md" onClick={addMission}>
            Нэмэх
          </Button>
        </div>
        {customMissions.length > 0 && (
          <div className="space-y-2 mt-4">
            {customMissions.map((m) => (
              <div key={m.id} className="flex items-center justify-between text-xs bg-mint-400/10 rounded-lg px-3 py-2">
                <span className="text-ink-900 dark:text-white">
                  {m.icon} {m.title}
                </span>
                <span className="text-mint-600 font-semibold">шинэ</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}

function AchievementsTab() {
  return (
    <Card>
      <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-4">
        Амжилтын тодорхойлолт ({achievementDefs.length})
      </h3>
      <table className="w-full text-xs">
        <thead>
          <tr className="text-left text-ink-300 border-b border-ink-100 dark:border-white/10">
            <th className="py-2 pr-2">Нэр</th>
            <th className="py-2 pr-2">Тайлбар</th>
            <th className="py-2 pr-2">Зорилт</th>
            <th className="py-2 pr-2">Хэмжигдэхүүн</th>
          </tr>
        </thead>
        <tbody>
          {achievementDefs.map((a) => (
            <tr key={a.id} className="border-b border-ink-100/50 dark:border-white/5">
              <td className="py-2 pr-2 text-ink-900 dark:text-white font-medium">
                {a.icon} {a.title}
              </td>
              <td className="py-2 pr-2 text-ink-500 dark:text-ink-300">{a.desc}</td>
              <td className="py-2 pr-2 text-ink-500 dark:text-ink-300">{a.goal}</td>
              <td className="py-2 pr-2 text-ink-500 dark:text-ink-300">{a.metric}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}

function PricingTab() {
  return (
    <Card>
      <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-4">Төлбөрийн төлөвлөгөө</h3>
      <table className="w-full text-xs">
        <thead>
          <tr className="text-left text-ink-300 border-b border-ink-100 dark:border-white/10">
            <th className="py-2 pr-2">Хугацаа</th>
            <th className="py-2 pr-2">Үнэ</th>
            <th className="py-2 pr-2">Сарын дундаж</th>
          </tr>
        </thead>
        <tbody>
          {pricingTiers.map((p) => (
            <tr key={p.months} className="border-b border-ink-100/50 dark:border-white/5">
              <td className="py-2 pr-2 text-ink-900 dark:text-white font-medium">{p.label}</td>
              <td className="py-2 pr-2 text-ink-500 dark:text-ink-300">{p.price.toLocaleString()}₮</td>
              <td className="py-2 pr-2 text-ink-500 dark:text-ink-300">{Math.round(p.price / p.months).toLocaleString()}₮</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}

function SettingsTab() {
  const [config, setConfig] = useState<GamificationConfig>(defaultGamificationConfig)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    loadGamificationConfig().then((c) => {
      setConfig(c)
      setLoading(false)
    })
  }, [])

  const field = (key: keyof GamificationConfig, label: string) => (
    <label className="flex flex-col gap-1 text-xs">
      <span className="text-ink-500 dark:text-ink-300 font-medium">{label}</span>
      <input
        type="number"
        min={1}
        value={config[key] as number}
        onChange={(e) => setConfig((c) => ({ ...c, [key]: Number(e.target.value) || 0 }))}
        className="rounded-lg border border-ink-100 dark:border-white/10 dark:bg-ink-900 dark:text-white px-3 py-2 text-sm"
      />
    </label>
  )

  const handleSave = async () => {
    setSaving(true)
    const ok = await saveGamificationConfig(config)
    setSaving(false)
    if (ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
  }

  if (loading) {
    return (
      <Card className="text-center !py-10">
        <div className="w-6 h-6 mx-auto rounded-full border-4 border-violet-200 border-t-violet-600 animate-spin" />
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <Card className="!py-3 !px-4 bg-amber-400/10 border-amber-400/30">
        <p className="text-xs text-amber-700 dark:text-amber-400">
          Эдгээр утгыг өөрчилвөл бүх хэрэглэгчид дараагийн удаа апп ачаалахад шинэ утгаар ажиллана.
        </p>
      </Card>

      <Card>
        <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-4">7 хоногийн зорилтууд</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {field('weeklyExerciseTarget', 'Дасгал — зорилт (тоо)')}
          {field('weeklyExerciseReward', 'Дасгал — шагнал (EXP)')}
          {field('weeklyMissionsTarget', 'Даалгавар — зорилт (тоо)')}
          {field('weeklyMissionsReward', 'Даалгавар — шагнал (EXP)')}
          {field('weeklyChessTarget', 'Шатар — зорилт (хожил)')}
          {field('weeklyChessReward', 'Шатар — шагнал (EXP)')}
        </div>
      </Card>

      <Card>
        <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-4">Season Pass шатнууд</h3>
        <div className="space-y-2">
          {config.seasonTiers.map((t, i) => (
            <div key={t.tier} className="flex items-center gap-2">
              <span className="text-lg w-8 shrink-0">{t.emoji}</span>
              <input
                value={t.name}
                onChange={(e) =>
                  setConfig((c) => {
                    const tiers = [...c.seasonTiers]
                    tiers[i] = { ...tiers[i], name: e.target.value }
                    return { ...c, seasonTiers: tiers }
                  })
                }
                className="flex-1 rounded-lg border border-ink-100 dark:border-white/10 dark:bg-ink-900 dark:text-white px-2 py-1.5 text-xs"
              />
              <input
                type="number"
                min={0}
                value={t.expRequired}
                onChange={(e) =>
                  setConfig((c) => {
                    const tiers = [...c.seasonTiers]
                    tiers[i] = { ...tiers[i], expRequired: Number(e.target.value) || 0 }
                    return { ...c, seasonTiers: tiers }
                  })
                }
                className="w-24 rounded-lg border border-ink-100 dark:border-white/10 dark:bg-ink-900 dark:text-white px-2 py-1.5 text-xs"
              />
              <span className="text-[10px] text-ink-300 shrink-0">EXP</span>
            </div>
          ))}
        </div>
      </Card>

      <Button onClick={handleSave} disabled={saving}>
        {saving ? 'Хадгалж байна...' : saved ? '✓ Хадгалагдлаа' : 'Хадгалах'}
      </Button>
    </div>
  )
}
