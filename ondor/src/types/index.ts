export type Gender = 'эрэгтэй' | 'эмэгтэй'

export interface QuestionnaireData {
  age: number | null
  gender: Gender | null
  height: number | null // cm
  weight: number | null // kg
  fatherHeight: number | null
  motherHeight: number | null
  sleepTime: string | null // "22:00"
  sleepDuration: number | null // hours
  exerciseFrequency: string | null
  exerciseType: string[] | null
  nutrition: string[] | null
  waterIntake: number | null // liters
  sunlightExposure: string | null
  screenTime: number | null // hours
  dailyActivity: string | null
  goal: string | null
}

export interface GrowthResult {
  growthScore: number
  currentHeight: number
  potentialLow: number
  potentialHigh: number
  strengths: string[]
  weaknesses: string[]
  advice: string[]
  percentile: number
  sleepScore: number
  nutritionScore: number
  activityScore: number
  habitScore: number
}

export interface AvatarConfig {
  skinTone: string
  hairStyle:
    | 'bald' | 'buzz' | 'short' | 'shortSide' | 'spiky' | 'mohawk'
    | 'curlyShort' | 'curlyLong' | 'wavyMedium' | 'straightLong'
    | 'longSidePart' | 'ponytail' | 'highPonytail' | 'pigtails'
    | 'bun' | 'bob' | 'afro' | 'braids' | 'bangs' | 'undercut'
  hairColor: string
  eyeStyle:
    | 'dot' | 'happy' | 'sparkle' | 'sleepy' | 'wink' | 'wide' | 'narrow'
    | 'hearts' | 'stars' | 'cat' | 'cross' | 'closedSmile' | 'surprised'
    | 'angry' | 'sad' | 'sideGlance' | 'lashes' | 'almond' | 'droopy' | 'doubleBlink'
  mouthStyle:
    | 'smile' | 'bigsmile' | 'neutral' | 'surprised' | 'smirk' | 'laughOpen'
    | 'tongueOut' | 'smug' | 'pouty' | 'whistle' | 'grinTeeth' | 'smallO'
    | 'flatSerious' | 'smirkRight' | 'smirkLeft' | 'kiss' | 'wavy' | 'gasp'
    | 'contentLine' | 'bigLaughTeeth'
  outfitColor: string
  accessory:
    | 'none' | 'glasses' | 'sunglasses' | 'headband' | 'cap' | 'beanie'
    | 'bandana' | 'bow' | 'earrings' | 'flower' | 'headphones' | 'crown'
    | 'halo' | 'ribbon' | 'starClip' | 'catEars' | 'scarf' | 'necklace'
    | 'monocle' | 'partyHat'
  bgColor: string
}

export interface UserProfile {
  name: string
  email: string
  age: number
  gender: Gender
  height: number
  weight: number
  goal: string
  avatarSeed: string
  avatar: AvatarConfig
  level: number
  exp: number
  expToNext: number
  streak: number
  isPremium: boolean
  planMonths: number | null // 1, 3, 6, 12 — null if never subscribed
  trialActive: boolean
  trialEndsAt: string | null
  joinedAt: string // ISO date string, set at registration time
  onboardingSeen: boolean
}

export interface Exercise {
  id: string
  name: string
  category: 'Сунгалт' | 'Үсрэлт' | 'Хөдөлгөөн' | 'Хүчний' | 'Йога' | 'Тэнцвэр'
  difficulty: 'Эхлэгч' | 'Дунд' | 'Ахисан'
  duration: number // minutes
  sets: number
  reps: string
  muscles: string[]
  description: string
  instructions: string[]
  warnings: string[]
  emoji: string
  coachTip: string // AI дасгалжуулагчийн зөв гүйцэтгэлийн зөвлөмж
  image?: string // /exercises/{id}.jpg — байхгүй бол emoji харагдана
  videoUrl?: string // YouTube embed URL — байхгүй бол видео хэсэг харагдахгүй
}

export interface DayPlan {
  day: number
  title: string
  exerciseIds: string[]
  completed: boolean
}

export interface Mission {
  id: string
  title: string
  desc: string
  exp: number
  icon: string
  done: boolean
}

export interface Achievement {
  id: string
  title: string
  desc: string
  icon: string
  unlocked: boolean
  progress: number
  goal: number
}

export interface ProgressPoint {
  label: string
  height: number
  weight: number
  growthScore: number
  sleep: number
  water: number
  exerciseMin: number
}

export interface MealSuggestion {
  meal: string // "Өглөөний хоол" гэх мэт
  items: string[]
  calories: number
}

export interface DayNutritionPlan {
  day: number
  targetCalories: number
  protein: string
  calcium: string
  vitaminD: string
  meals: MealSuggestion[]
  tip: string
}
