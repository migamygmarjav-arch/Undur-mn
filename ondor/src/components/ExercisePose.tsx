import type { Exercise } from '../types'

type PoseKey =
  | 'stretchUp'
  | 'forwardBend'
  | 'jump'
  | 'run'
  | 'jumpingJack'
  | 'plank'
  | 'squat'
  | 'pushup'
  | 'lunge'
  | 'treePose'
  | 'childPose'
  | 'balanceOneLeg'

interface Limb {
  shoulderEnd: [number, number]
  hipEnd: [number, number]
}

const POSES: Record<PoseKey, Limb> = {
  stretchUp: { shoulderEnd: [32, 8], hipEnd: [42, 92] },
  forwardBend: { shoulderEnd: [30, 68], hipEnd: [46, 92] },
  jump: { shoulderEnd: [28, 10], hipEnd: [34, 78] },
  run: { shoulderEnd: [64, 44], hipEnd: [30, 86] },
  jumpingJack: { shoulderEnd: [18, 12], hipEnd: [22, 90] },
  plank: { shoulderEnd: [50, 70], hipEnd: [30, 55] },
  squat: { shoulderEnd: [66, 46], hipEnd: [28, 78] },
  pushup: { shoulderEnd: [50, 70], hipEnd: [28, 60] },
  lunge: { shoulderEnd: [30, 12], hipEnd: [66, 88] },
  treePose: { shoulderEnd: [40, 6], hipEnd: [58, 70] },
  childPose: { shoulderEnd: [16, 62], hipEnd: [64, 78] },
  balanceOneLeg: { shoulderEnd: [24, 24], hipEnd: [40, 92] },
}

function poseForExercise(ex: Exercise): PoseKey {
  const n = ex.name

  if (n.includes('Тавцан') || n.includes('Plank')) return 'plank'
  if (n.includes('өшилт') || n.includes('Push')) return 'pushup'
  if (n.includes('Улаг') || n.includes('squat') || n.includes('Squat')) return ex.name.includes('Улаг') ? 'lunge' : 'squat'
  if (n.includes('Модны') || n.includes('тэнцвэржих байрлал')) return 'treePose'
  if (n.includes('Хүүхдийн') || n.includes('Кобра') || n.includes('Муур') || n.includes('нохой') || n.includes('Сфинкс')) return 'childPose'
  if (n.includes('бөхийж') || n.includes('урагш сунгах') || n.includes('форвард')) return 'forwardBend'
  if (n.includes('Алгаа ташилт')) return 'jumpingJack'
  if (n.includes('Дэгдэмхий') || n.includes('үсрэлт')) return 'jump'
  if (n.includes('гүйлт') || n.includes('гүйх') || n.includes('алхаа')) return 'run'
  if (n.includes('Тэнцвэр') || n.includes('нэг хөл')) return 'balanceOneLeg'
  if (n.includes('Дайчин') || n.includes('Гүүр') || n.includes('Тэвшин') || n.includes('өргөх')) return 'lunge'
  if (n.includes('Уулын') || n.includes('Гараа өргөх')) return 'stretchUp'

  switch (ex.category) {
    case 'Үсрэлт':
      return 'jump'
    case 'Хөдөлгөөн':
      return 'run'
    case 'Хүчний':
      return 'pushup'
    case 'Тэнцвэр':
      return 'balanceOneLeg'
    case 'Йога':
      return 'childPose'
    case 'Сунгалт':
    default:
      return 'stretchUp'
  }
}

interface ExercisePoseProps {
  exercise: Exercise
  size?: number
  className?: string
}

/** id-с тогтмол (санамсаргүй биш, консистент) хувилбар гаргаж, ижил ангиллын
 *  дасгалуудыг бага зэрэг өөр харагдуулна (толин тусгал/эргэлт). */
function variantFor(id: string): { mirror: boolean; rotate: number } {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) % 997
  return { mirror: hash % 2 === 0, rotate: (hash % 5) - 2 }
}

/** Дасгал бүрийн ерөнхий байрлалыг харуулсан энгийн дүрст зураг — жинхэнэ зураг
 *  байхгүй үед emoji-ээс илүү тодорхой дүрслэл өгнө. Бодит хүний зураг биш. */
export default function ExercisePose({ exercise, size = 120, className = '' }: ExercisePoseProps) {
  const pose = POSES[poseForExercise(exercise)]
  const { mirror, rotate } = variantFor(exercise.id)
  const shoulder: [number, number] = [50, 35]
  const hip: [number, number] = [50, 58]

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className}>
      <defs>
        <linearGradient id={`pose-bg-${exercise.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAE5FF" />
          <stop offset="100%" stopColor="#DCEBFF" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="16" fill={`url(#pose-bg-${exercise.id})`} />

      <g transform={`translate(50 50) scale(${mirror ? -1 : 1} 1) rotate(${rotate}) translate(-50 -50)`}>
      {/* legs */}
      <line x1={hip[0]} y1={hip[1]} x2={pose.hipEnd[0]} y2={pose.hipEnd[1]} stroke="#3D7CF7" strokeWidth={5} strokeLinecap="round" />
      <line
        x1={hip[0]}
        y1={hip[1]}
        x2={100 - pose.hipEnd[0]}
        y2={pose.hipEnd[1] - 6}
        stroke="#3D7CF7"
        strokeWidth={5}
        strokeLinecap="round"
      />

      {/* torso */}
      <line x1={50} y1={32} x2={hip[0]} y2={hip[1]} stroke="#5335B5" strokeWidth={7} strokeLinecap="round" />

      {/* arms */}
      <line x1={shoulder[0]} y1={shoulder[1]} x2={pose.shoulderEnd[0]} y2={pose.shoulderEnd[1]} stroke="#7B5CF0" strokeWidth={5} strokeLinecap="round" />
      <line
        x1={shoulder[0]}
        y1={shoulder[1]}
        x2={100 - pose.shoulderEnd[0]}
        y2={pose.shoulderEnd[1] - 4}
        stroke="#7B5CF0"
        strokeWidth={5}
        strokeLinecap="round"
      />

      {/* head */}
      <circle cx={50} cy={22} r={10} fill="#5335B5" />
      </g>
    </svg>
  )
}
