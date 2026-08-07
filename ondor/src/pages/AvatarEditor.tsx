import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import Button from '../components/Button'
import AvatarRenderer from '../components/AvatarRenderer'
import { useApp } from '../context/AppContext'
import {
  skinTones,
  hairColors,
  outfitColors,
  bgColors,
  hairStyles,
  eyeStyles,
  mouthStyles,
  accessories,
  randomAvatar,
} from '../data/avatarOptions'
import type { AvatarConfig } from '../types'

export default function AvatarEditor() {
  const { profile, updateAvatar } = useApp()
  const navigate = useNavigate()
  const [draft, setDraft] = useState<AvatarConfig>(profile.avatar)

  const set = <K extends keyof AvatarConfig>(key: K, value: AvatarConfig[K]) =>
    setDraft((d) => ({ ...d, [key]: value }))

  const save = () => {
    updateAvatar(draft)
    navigate('/profile')
  }

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-2xl mx-auto pb-14">
        <div className="flex items-center justify-between">
          <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">Аватар тохируулах</h1>
          <button
            onClick={() => setDraft(randomAvatar())}
            className="text-sm font-semibold text-violet-600 flex items-center gap-1.5"
          >
            🎲 Санамсаргүй
          </button>
        </div>

        <div className="flex justify-center mt-6">
          <motion.div
            key={JSON.stringify(draft)}
            initial={{ scale: 0.9, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            <AvatarRenderer config={draft} size={160} className="shadow-glow rounded-full" />
          </motion.div>
        </div>

        <div className="mt-8 flex flex-col gap-6">
          <SwatchRow label="Арьсны өнгө" options={skinTones} value={draft.skinTone} onChange={(v) => set('skinTone', v)} />

          <StyleRow
            label="Үсний загвар"
            options={hairStyles}
            value={draft.hairStyle}
            onChange={(v) => set('hairStyle', v)}
          />
          <SwatchRow label="Үсний өнгө" options={hairColors} value={draft.hairColor} onChange={(v) => set('hairColor', v)} />

          <StyleRow label="Нүд" options={eyeStyles} value={draft.eyeStyle} onChange={(v) => set('eyeStyle', v)} />
          <StyleRow label="Ам" options={mouthStyles} value={draft.mouthStyle} onChange={(v) => set('mouthStyle', v)} />

          <SwatchRow label="Хувцасны өнгө" options={outfitColors} value={draft.outfitColor} onChange={(v) => set('outfitColor', v)} />
          <StyleRow label="Аксессуар" options={accessories} value={draft.accessory} onChange={(v) => set('accessory', v)} />
          <SwatchRow label="Дэвсгэр өнгө" options={bgColors} value={draft.bgColor} onChange={(v) => set('bgColor', v)} />
        </div>

        <div className="flex gap-3 mt-8 sticky bottom-4">
          <Button variant="outline" size="lg" onClick={() => navigate('/profile')}>
            Цуцлах
          </Button>
          <Button size="lg" full onClick={save}>
            Хадгалах
          </Button>
        </div>
      </div>
    </AppShell>
  )
}

function SwatchRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <Card className="!p-4">
      <p className="text-xs font-semibold text-ink-500 dark:text-ink-300 mb-3">{label}</p>
      <div className="flex flex-wrap gap-2.5">
        {options.map((c) => (
          <button
            key={c}
            onClick={() => onChange(c)}
            className={`w-9 h-9 rounded-full border-2 transition-transform ${
              value === c ? 'border-violet-500 scale-110 shadow-soft' : 'border-white'
            }`}
            style={{ background: c, boxShadow: value === c ? undefined : '0 0 0 1px #E7E4F0' }}
            aria-label={c}
          />
        ))}
      </div>
    </Card>
  )
}

function StyleRow<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { key: T; label: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <Card className="!p-4">
      <p className="text-xs font-semibold text-ink-500 dark:text-ink-300 mb-3">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.key}
            onClick={() => onChange(o.key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium border-2 transition-colors ${
              value === o.key ? 'border-violet-500 bg-violet-50 text-violet-700' : 'border-ink-100 text-ink-500 dark:text-ink-300'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </Card>
  )
}
