import { motion } from 'framer-motion'

interface RingGaugeProps {
  value: number // 0-100
  size?: number
  stroke?: number
  label?: string
  sublabel?: string
  colorFrom?: string
  colorTo?: string
}

export default function RingGauge({
  value,
  size = 160,
  stroke = 14,
  label,
  sublabel,
  colorFrom = '#7B5CF0',
  colorTo = '#3D7CF7',
}: RingGaugeProps) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(100, Math.max(0, value)) / 100) * circumference
  const gradId = `ring-grad-${colorFrom.replace('#', '')}-${colorTo.replace('#', '')}`

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorFrom} />
            <stop offset="100%" stopColor={colorTo} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#EFECFF" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        {label && <span className="font-display font-extrabold text-ink-900 dark:text-white" style={{ fontSize: size * 0.24 }}>{label}</span>}
        {sublabel && <span className="text-ink-500 dark:text-ink-300 text-xs mt-0.5">{sublabel}</span>}
      </div>
    </div>
  )
}
