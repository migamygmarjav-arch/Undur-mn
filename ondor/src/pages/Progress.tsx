import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts'

const metrics = [
  { key: 'height', label: 'Өндөр', unit: 'см', color: '#7B5CF0' },
  { key: 'weight', label: 'Жин', unit: 'кг', color: '#3D7CF7' },
  { key: 'growthScore', label: 'Өсөлтийн оноо', unit: '', color: '#3FD08C' },
  { key: 'sleep', label: 'Унтах', unit: 'ц', color: '#F79A1E' },
  { key: 'water', label: 'Ус', unit: 'л', color: '#5D9BFF' },
] as const

export default function Progress() {
  const { progressHistory, questionnaireDone } = useApp()
  const navigate = useNavigate()
  const [active, setActive] = useState<(typeof metrics)[number]['key']>('height')
  const activeMeta = metrics.find((m) => m.key === active)!

  if (!questionnaireDone || progressHistory.length === 0) {
    return (
      <AppShell>
        <div className="px-5 sm:px-8 pt-8 max-w-2xl mx-auto pb-10 text-center">
          <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">Ахиц дэвшил</h1>
          <Card className="mt-8 !py-12">
            <span className="text-4xl">📈</span>
            <p className="font-display font-bold text-ink-900 dark:text-white mt-4">Одоогоор өгөгдөл алга</p>
            <p className="text-ink-400 dark:text-ink-300 text-sm mt-2 max-w-xs mx-auto">
              Асуулгаа бөглөж, платформыг тогтмол ашигласнаар таны өндөр, жин, өсөлтийн оноо, унтах, усны
              түүх энд хуримтлагдаж эхэлнэ.
            </p>
            <Button className="mt-5" onClick={() => navigate('/questionnaire')}>
              Асуулга бөглөх →
            </Button>
          </Card>
        </div>
      </AppShell>
    )
  }

  const first = progressHistory[0]
  const last = progressHistory[progressHistory.length - 1]
  const delta = (Number(last[active]) - Number(first[active])).toFixed(1)
  const hasEnoughForTrend = progressHistory.length >= 2

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-4xl mx-auto pb-10">
        <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">Ахиц дэвшил</h1>
        <p className="text-ink-400 dark:text-ink-300 text-sm mt-1">
          {hasEnoughForTrend ? 'Одоог хүртэлх өөрчлөлтөө хараарай' : 'Эхний бүртгэл хийгдлээ — тогтмол ашигласнаар график баяжина'}
        </p>

        <div className="flex gap-2 mt-6 overflow-x-auto pb-1">
          {metrics.map((m) => (
            <button
              key={m.key}
              onClick={() => setActive(m.key)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                active === m.key ? 'text-white border-transparent' : 'bg-white text-ink-500 dark:text-ink-300 border-ink-100'
              }`}
              style={active === m.key ? { background: m.color } : {}}
            >
              {m.label}
            </button>
          ))}
        </div>

        <Card className="mt-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-300 font-medium">{activeMeta.label}</p>
              <p className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">
                {last[active]} {activeMeta.unit}
              </p>
            </div>
            {hasEnoughForTrend && (
              <span className={`text-sm font-semibold ${Number(delta) >= 0 ? 'text-mint-500' : 'text-coral-500'}`}>
                {Number(delta) >= 0 ? '↑' : '↓'} {Math.abs(Number(delta))} {activeMeta.unit}
              </span>
            )}
          </div>
          <div style={{ width: '100%', height: 260 }} className="mt-4">
            {hasEnoughForTrend ? (
              <ResponsiveContainer>
                <LineChart data={progressHistory}>
                  <CartesianGrid strokeDasharray="4 4" stroke="#E7E4F0" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9691A8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#9691A8' }} axisLine={false} tickLine={false} width={32} />
                  <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, border: '1px solid #E7E4F0' }} />
                  <Line type="monotone" dataKey={active} stroke={activeMeta.color} strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-center text-xs text-ink-300 max-w-xs mx-auto">
                Дор хаяж 2 дахь удаагийн бүртгэл хийгдэх үед энд график харагдана.
              </div>
            )}
          </div>
        </Card>

        {hasEnoughForTrend && (
          <div className="grid sm:grid-cols-2 gap-5 mt-5">
            <Card>
              <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-4">Өсөлтийн оноогийн харьцуулалт</h3>
              <div style={{ width: '100%', height: 200 }}>
                <ResponsiveContainer>
                  <BarChart data={progressHistory}>
                    <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#9691A8' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, border: '1px solid #E7E4F0' }} />
                    <Bar dataKey="growthScore" fill="#7B5CF0" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card>
              <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-4">Түүхийн он цагийн хэлхээс</h3>
              <div className="space-y-4 max-h-52 overflow-y-auto pr-1">
                {[...progressHistory].reverse().map((p, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span className="w-14 text-ink-300 text-xs shrink-0">{p.label}</span>
                    <div className="flex-1 h-px bg-ink-100" />
                    <span className="text-ink-700 dark:text-ink-100 font-medium text-xs">
                      {p.height}см • {p.weight}кг • оноо {p.growthScore}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  )
}
