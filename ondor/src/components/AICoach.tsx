import { motion } from 'framer-motion'
import type { Gender } from '../types'

interface AICoachProps {
  gender?: Gender
  tip: string
  name?: string
  size?: number
}

/** Friendly rounded robot mascot for the AI coach — a small bow/antenna accent
 *  differs by the user's stated gender, purely decorative (not a real person). */
export default function AICoach({ gender = 'эрэгтэй', tip, name = 'ӨНДӨР AI дасгалжуулагч', size = 88 }: AICoachProps) {
  const isFemale = gender === 'эмэгтэй'

  return (
    <div className="flex items-start gap-4">
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative shrink-0"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 100 100" width={size} height={size}>
          <defs>
            <linearGradient id="coachGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9678FF" />
              <stop offset="100%" stopColor="#5D9BFF" />
            </linearGradient>
          </defs>

          {/* antenna */}
          <line x1="50" y1="12" x2="50" y2="20" stroke="#B7A4FF" strokeWidth="3" strokeLinecap="round" />
          <circle cx="50" cy="10" r="4" fill="#FFD23F" />

          {/* ears */}
          <rect x="14" y="42" width="8" height="16" rx="4" fill="url(#coachGrad)" />
          <rect x="78" y="42" width="8" height="16" rx="4" fill="url(#coachGrad)" />

          {/* head (rounded square) */}
          <rect x="22" y="22" width="56" height="50" rx="20" fill="url(#coachGrad)" />

          {/* screen face */}
          <rect x="30" y="32" width="40" height="30" rx="14" fill="#F4F2FF" />

          {/* eyes */}
          <circle cx="42" cy="46" r="4.2" fill="#2A2438" />
          <circle cx="43.4" cy="44.4" r="1.3" fill="white" />
          <circle cx="58" cy="46" r="4.2" fill="#2A2438" />
          <circle cx="59.4" cy="44.4" r="1.3" fill="white" />

          {/* smile */}
          <path d="M40 53 Q50 60 60 53" stroke="#2A2438" strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* rosy cheeks */}
          <circle cx="34" cy="53" r="3" fill="#FF9A9E" opacity="0.5" />
          <circle cx="66" cy="53" r="3" fill="#FF9A9E" opacity="0.5" />

          {/* bow (female) or small chip accent (male) */}
          {isFemale ? (
            <g transform="translate(50 20)">
              <path d="M-8 0 Q-14 -6 -8 -10 Q-2 -6 0 0 Q2 -6 8 -10 Q14 -6 8 0 Q2 3 0 6 Q-2 3 -8 0Z" fill="#FF7AA2" />
            </g>
          ) : (
            <rect x="46" y="15" width="8" height="5" rx="2" fill="#B7A4FF" />
          )}

          {/* body */}
          <rect x="30" y="74" width="40" height="20" rx="10" fill="url(#coachGrad)" />
          <circle cx="50" cy="84" r="4" fill="#FFD23F" />
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="relative bg-white dark:bg-ink-800 border border-violet-100 dark:border-white/10 rounded-2xl rounded-tl-sm px-4 py-3 shadow-soft flex-1"
      >
        <p className="text-[11px] font-semibold text-violet-500 mb-0.5">{name}</p>
        <p className="text-sm text-ink-700 dark:text-ink-100 leading-relaxed">{tip}</p>
      </motion.div>
    </div>
  )
}
