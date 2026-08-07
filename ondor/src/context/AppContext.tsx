import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { User } from 'firebase/auth'
import type {
  QuestionnaireData,
  GrowthResult,
  UserProfile,
  Mission,
  Achievement,
  ProgressPoint,
} from '../types'
import { achievementDefs, freshMissions } from '../data/content'
import { defaultAvatar } from '../data/avatarOptions'
import { rankUnlockExp, LEVELS_PER_RANK, TOTAL_CHESS_LEVELS } from '../data/chessRanks'
import { signInWithGoogle, signOutUser, subscribeToAuthChanges, firebaseReady } from '../lib/authService'
import { loadUserData, saveUserData, type SyncedUserData } from '../lib/userDataService'
import { updateLeaderboardEntry } from '../lib/leaderboardService'
import { updateParentSummary } from '../lib/parentService'
import { trackEvent, AnalyticsEvents } from '../lib/analytics'
import { loadGamificationConfig, defaultGamificationConfig, type GamificationConfig } from '../lib/gamificationConfigService'
import type { SeasonTier } from '../data/seasonTiers'
import { generateAIInsights } from '../lib/aiAnalysis'

/** Долоо хоногийн зорилтын "долоо хоног солигдсон эсэх"-ийг мэдэхэд ашиглана —
 *  тухайн долоо хоногийн Даваа гарагийн огноог түлхүүр болгоно. */
function getWeekKey(d: Date = new Date()): string {
  const date = new Date(d)
  const day = date.getDay()
  const diffToMonday = (day + 6) % 7
  date.setDate(date.getDate() - diffToMonday)
  date.setHours(0, 0, 0, 0)
  return date.toISOString().slice(0, 10)
}

/** Season Pass-ийн "сар солигдсон эсэх"-ийг мэдэхэд ашиглана. */
function getMonthKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

const emptyQuestionnaire: QuestionnaireData = {
  age: null,
  gender: null,
  height: null,
  weight: null,
  fatherHeight: null,
  motherHeight: null,
  sleepTime: null,
  sleepDuration: null,
  exerciseFrequency: null,
  exerciseType: null,
  nutrition: null,
  waterIntake: null,
  sunlightExposure: null,
  screenTime: null,
  dailyActivity: null,
  goal: null,
}

function freshProfile(name: string, email: string): UserProfile {
  return {
    name: name || 'Хэрэглэгч',
    email,
    age: 14,
    gender: 'эрэгтэй',
    height: 0,
    weight: 0,
    goal: '',
    avatarSeed: email || name,
    avatar: defaultAvatar('эрэгтэй'),
    level: 1,
    exp: 0,
    expToNext: 200,
    streak: 0,
    isPremium: false,
    planMonths: null,
    trialActive: false,
    trialEndsAt: null,
    joinedAt: new Date().toISOString(),
    onboardingSeen: false,
  }
}

function computeResult(q: QuestionnaireData): GrowthResult {
  let sleepScore = 60
  if (q.sleepDuration) sleepScore = Math.min(100, Math.round((q.sleepDuration / 9) * 100))
  if (q.sleepTime === '21:00' || q.sleepTime === '22:00') sleepScore = Math.min(100, sleepScore + 8)

  let nutritionScore = 55
  if (q.nutrition) nutritionScore = Math.min(100, 40 + q.nutrition.length * 12)

  let activityScore = 50
  const freqMap: Record<string, number> = {
    'Өдөр бүр': 95,
    '4-6 удаа/долоо хоног': 82,
    '2-3 удаа/долоо хоног': 65,
    Ховор: 35,
    'Бараг үгүй': 20,
  }
  if (q.exerciseFrequency) activityScore = freqMap[q.exerciseFrequency] ?? 50
  if (q.screenTime && q.screenTime > 5) activityScore = Math.max(20, activityScore - 10)

  const habitScore = Math.round(
    (sleepScore + nutritionScore + activityScore + (q.waterIntake ? Math.min(100, q.waterIntake * 40) : 50)) / 4
  )

  const growthScore = Math.round(sleepScore * 0.3 + nutritionScore * 0.25 + activityScore * 0.25 + habitScore * 0.2)

  const midParent = q.fatherHeight && q.motherHeight ? (q.fatherHeight + q.motherHeight) / 2 : 168
  const genderAdj = q.gender === 'эрэгтэй' ? 6.5 : -6.5
  const base = midParent + genderAdj
  const potentialLow = Math.round(base - 4)
  const potentialHigh = Math.round(base + 4)

  const strengths: string[] = []
  const weaknesses: string[] = []
  const advice: string[] = []

  if (sleepScore >= 75) strengths.push('Тогтмол, хангалттай унтдаг')
  else {
    weaknesses.push('Унтах цаг тогтвортой бус эсвэл дутуу байна')
    advice.push('Өдөр бүр 22:00 цагаас өмнө орондоо орохыг зорь')
  }

  if (activityScore >= 75) strengths.push('Идэвхтэй хөдөлгөөнтэй')
  else {
    weaknesses.push('Дасгал хөдөлгөөн хангалтгүй')
    advice.push('Долоо хоногт багадаа 4 удаа 20+ минут дасгал хийхийг зорь')
  }

  if (nutritionScore >= 70) strengths.push('Тэнцвэртэй хооллолттой')
  else {
    weaknesses.push('Хоолны дэглэм олон янз бус байна')
    advice.push('Уураг, кальци, D аминдэм ихтэй хоол нэмж хэрэглэ')
  }

  if (q.waterIntake && q.waterIntake >= 1.8) strengths.push('Хангалттай ус уудаг')
  else advice.push('Өдөрт дор хаяж 6-8 аяга ус уухыг зорь')

  if (q.sunlightExposure === 'Өдөр бүр' || q.sunlightExposure === 'Их') strengths.push('Нарны гэрэлтэй сайн харьцдаг')
  else advice.push('Өдөрт 15-20 минут гадаа гарч, нарны D аминдэм ав')

  if (strengths.length === 0) strengths.push('Платформыг ашиглаж эхэлсэн нь эхний том алхам')
  if (weaknesses.length === 0) weaknesses.push('Одоогийн дадал зуршил тогтвортой байна')

  const percentile = Math.min(97, Math.max(8, Math.round(growthScore * 0.9)))

  return {
    growthScore,
    currentHeight: q.height ?? 150,
    potentialLow,
    potentialHigh,
    strengths,
    weaknesses,
    advice: advice.slice(0, 4),
    percentile,
    sleepScore,
    nutritionScore,
    activityScore,
    habitScore,
  }
}

/** Эхлээд дүрэмд суурилсан оноог тооцоолоод, боломжтой бол Claude API-аар
 *  илүү хувийн шинжтэй strengths/weaknesses/advice текст үүсгэнэ. API
 *  тохируулагдаагүй эсвэл алдаа гарвал дүрэмд суурилсан текст хэвээр үлдэнэ. */
async function computeResultWithAI(q: QuestionnaireData): Promise<{ result: GrowthResult; aiPowered: boolean }> {
  const baseResult = computeResult(q)
  const insights = await generateAIInsights(q, {
    sleepScore: baseResult.sleepScore,
    nutritionScore: baseResult.nutritionScore,
    activityScore: baseResult.activityScore,
    habitScore: baseResult.habitScore,
  })
  if (!insights) return { result: baseResult, aiPowered: false }
  return {
    result: { ...baseResult, strengths: insights.strengths, weaknesses: insights.weaknesses, advice: insights.advice },
    aiPowered: true,
  }
}

interface Counters {
  missionsCompleted: number
  exercisesCompleted: number
  waterMissionsCompleted: number
}

interface AppContextValue {
  isAuthenticated: boolean
  authLoading: boolean
  authError: string | null
  firebaseConfigured: boolean
  isAdmin: boolean
  uid: string | null
  loginWithGoogle: () => Promise<void>
  logout: () => void

  questionnaire: QuestionnaireData
  updateQuestionnaire: (patch: Partial<QuestionnaireData>) => void
  questionnaireDone: boolean

  result: GrowthResult | null
  resultIsAIPowered: boolean
  runAnalysis: () => Promise<void>

  profile: UserProfile
  addExp: (amount: number) => void
  updateAvatar: (avatar: UserProfile['avatar']) => void
  completeOnboarding: () => void

  missions: Mission[]
  toggleMission: (id: string) => void

  completedExerciseIds: Set<string>
  toggleExerciseComplete: (id: string) => void

  achievements: Achievement[]

  progressHistory: ProgressPoint[]
  chessProgress: number
  recordChessWin: () => number | null
  weeklyExercises: number
  weeklyTarget: number
  weeklyClaimed: boolean
  claimWeeklyReward: () => void
  weeklyMissions: number
  weeklyMissionsTarget: number
  weeklyMissionsClaimed: boolean
  claimWeeklyMissionsReward: () => void
  weeklyChessWins: number
  weeklyChessTarget: number
  weeklyChessClaimed: boolean
  claimWeeklyChessReward: () => void
  seasonExp: number
  seasonTiers: SeasonTier[]

  startTrial: () => void
  subscribe: (months: number) => void
  cancelPremium: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [gamificationConfig, setGamificationConfig] = useState<GamificationConfig>(defaultGamificationConfig)

  // Тоглоомжуулалтын тохиргоог (7 хоногийн зорилт, Season Pass шат) нэвтрэлтээс
  // үл хамааран, аппыг ачаалахад нэг удаа Firestore-с татна — админ өөрчилвөл
  // бүх хэрэглэгчид (дараагийн ачаалалт дээр) шинэ утга харагдана.
  useEffect(() => {
    loadGamificationConfig().then(setGamificationConfig)
  }, [])
  const [authLoading, setAuthLoading] = useState(true)
  const [authError, setAuthError] = useState<string | null>(null)
  const [uid, setUid] = useState<string | null>(null)

  const [questionnaire, setQuestionnaire] = useState<QuestionnaireData>(emptyQuestionnaire)
  const [questionnaireDone, setQuestionnaireDone] = useState(false)
  const [result, setResult] = useState<GrowthResult | null>(null)
  const [resultIsAIPowered, setResultIsAIPowered] = useState(false)
  const [missions, setMissions] = useState<Mission[]>(freshMissions())
  const [completedExerciseIds, setCompletedExerciseIds] = useState<Set<string>>(new Set())
  const [progressHistory, setProgressHistory] = useState<ProgressPoint[]>([])
  const [chessProgress, setChessProgress] = useState(0)
  const [weekKey, setWeekKey] = useState(getWeekKey())
  const [weeklyExercises, setWeeklyExercises] = useState(0)
  const [weeklyClaimed, setWeeklyClaimed] = useState(false)
  const [weeklyMissions, setWeeklyMissions] = useState(0)
  const [weeklyMissionsClaimed, setWeeklyMissionsClaimed] = useState(false)
  const [weeklyChessWins, setWeeklyChessWins] = useState(0)
  const [weeklyChessClaimed, setWeeklyChessClaimed] = useState(false)
  const [seasonMonthKey, setSeasonMonthKey] = useState(getMonthKey())
  const [seasonExp, setSeasonExp] = useState(0)
  const [counters, setCounters] = useState<Counters>({ missionsCompleted: 0, exercisesCompleted: 0, waterMissionsCompleted: 0 })
  const [profile, setProfile] = useState<UserProfile>(freshProfile('Зочин', ''))

  // Firestore-с ачаалж дуустал автоматаар бичихээс сэргийлнэ
  const hydratedRef = useRef(false)
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // === Google auth session сэргээх ===
  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges(async (user: User | null) => {
      if (!user) {
        setIsAuthenticated(false)
        setUid(null)
        setAuthLoading(false)
        return
      }
      setUid(user.uid)
      hydratedRef.current = false
      try {
        const existing = await loadUserData(user.uid)
        if (existing) {
          setProfile(existing.profile)
          setQuestionnaire(existing.questionnaire)
          setQuestionnaireDone(existing.questionnaireDone)
          setResult(existing.result)
          setResultIsAIPowered(false)
          setMissions(existing.missions)
          setCompletedExerciseIds(new Set(existing.completedExerciseIds))
          setProgressHistory(existing.progressHistory)
          setCounters(existing.counters)
          setChessProgress(existing.chessProgress ?? 0)
          const currentWeek = getWeekKey()
          if (existing.weekKey === currentWeek) {
            setWeekKey(currentWeek)
            setWeeklyExercises(existing.weeklyExercises ?? 0)
            setWeeklyClaimed(existing.weeklyClaimed ?? false)
            setWeeklyMissions(existing.weeklyMissions ?? 0)
            setWeeklyMissionsClaimed(existing.weeklyMissionsClaimed ?? false)
            setWeeklyChessWins(existing.weeklyChessWins ?? 0)
            setWeeklyChessClaimed(existing.weeklyChessClaimed ?? false)
          } else {
            setWeekKey(currentWeek)
            setWeeklyExercises(0)
            setWeeklyClaimed(false)
            setWeeklyMissions(0)
            setWeeklyMissionsClaimed(false)
            setWeeklyChessWins(0)
            setWeeklyChessClaimed(false)
          }
          const currentMonth = getMonthKey()
          if (existing.seasonMonthKey === currentMonth) {
            setSeasonMonthKey(currentMonth)
            setSeasonExp(existing.seasonExp ?? 0)
          } else {
            setSeasonMonthKey(currentMonth)
            setSeasonExp(0)
          }
        } else {
          // Google акаунтаар анх удаа нэвтэрч буй хэрэглэгч — шинэ, хоосон профайл
          setProfile(freshProfile(user.displayName ?? 'Хэрэглэгч', user.email ?? ''))
          setQuestionnaire(emptyQuestionnaire)
          setQuestionnaireDone(false)
          setResult(null)
          setResultIsAIPowered(false)
          setMissions(freshMissions())
          setCompletedExerciseIds(new Set())
          setProgressHistory([])
          setCounters({ missionsCompleted: 0, exercisesCompleted: 0, waterMissionsCompleted: 0 })
          setChessProgress(0)
          setWeekKey(getWeekKey())
          setWeeklyExercises(0)
          setWeeklyClaimed(false)
          setWeeklyMissions(0)
          setWeeklyMissionsClaimed(false)
          setWeeklyChessWins(0)
          setWeeklyChessClaimed(false)
          setSeasonMonthKey(getMonthKey())
          setSeasonExp(0)

          // Найзын урилгын линкээр орж ирсэн шинэ хэрэглэгчид нэг удаагийн урамшуулал.
          // Анхаар: энэ нь зөвхөн ШИНЭ хэрэглэгчид (уригдсан талд) л EXP өгдөг —
          // уригч талд шагнал өгөхийн тулд өөр хэрэглэгчийн Firestore баримт бичигт
          // бичих шаардлагатай бөгөөд энэ нь Firestore Rules-ээр хориглогдсон тул
          // (зөвхөн өөрийн баримтаа бичих боломжтой) backend (Cloud Function)
          // шаардлагатай — одоогоор хэрэгжээгүй.
          try {
            const ref = typeof window !== 'undefined' ? sessionStorage.getItem('ondor_ref') : null
            if (ref) {
              addExp(30)
              sessionStorage.removeItem('ondor_ref')
            }
          } catch {
            // sessionStorage байхгүй орчинд (жишээ нь SSR) алгасна
          }
        }
      } catch (err) {
        console.error('Failed to load user data from Firestore', err)
        setAuthError('Мэдээлэл ачаалахад алдаа гарлаа. Интернэт холболтоо шалгана уу.')
      }
      hydratedRef.current = true
      setIsAuthenticated(true)
      setAuthLoading(false)
    })
    return unsubscribe
  }, [])

  // === Firestore руу автоматаар (debounce) хадгалах ===
  useEffect(() => {
    if (!uid || !hydratedRef.current) return
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => {
      const payload: SyncedUserData = {
        profile,
        questionnaire,
        questionnaireDone,
        result,
        missions,
        completedExerciseIds: Array.from(completedExerciseIds),
        progressHistory,
        chessProgress,
        weekKey,
        weeklyExercises,
        weeklyClaimed,
        weeklyMissions,
        weeklyMissionsClaimed,
        weeklyChessWins,
        weeklyChessClaimed,
        seasonMonthKey,
        seasonExp,
        counters,
      }
      saveUserData(uid, payload).catch((err) => console.error('Failed to save user data to Firestore', err))
    }, 700)
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    uid,
    profile,
    questionnaire,
    questionnaireDone,
    result,
    missions,
    completedExerciseIds,
    progressHistory,
    chessProgress,
    weekKey,
    weeklyExercises,
    weeklyClaimed,
    weeklyMissions,
    weeklyMissionsClaimed,
    weeklyChessWins,
    weeklyChessClaimed,
    seasonMonthKey,
    seasonExp,
    counters,
  ])

  // === Leaderboard-ийн (нэр/имэйлгүй, зөвхөн avatar+түвшин) бичлэгийг синк хийх ===
  const leaderboardTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    if (!uid || !hydratedRef.current) return
    if (leaderboardTimerRef.current) clearTimeout(leaderboardTimerRef.current)
    leaderboardTimerRef.current = setTimeout(() => {
      updateLeaderboardEntry(uid, profile.avatar, profile.level, profile.exp, profile.streak)
    }, 1200)
    return () => {
      if (leaderboardTimerRef.current) clearTimeout(leaderboardTimerRef.current)
    }
  }, [uid, profile.avatar, profile.level, profile.exp, profile.streak])

  // === Эцэг эхийн хяналтын самбарын хураангуйг синк хийх ===
  const parentTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    if (!uid || !hydratedRef.current) return
    if (parentTimerRef.current) clearTimeout(parentTimerRef.current)
    parentTimerRef.current = setTimeout(() => {
      const todayMissionsDone = missions.filter((m) => m.done).length
      updateParentSummary(uid, {
        age: profile.age,
        gender: profile.gender,
        height: profile.height,
        weight: profile.weight,
        growthScore: result?.growthScore ?? null,
        level: profile.level,
        exp: profile.exp,
        streak: profile.streak,
        todayMissionsDone,
        todayMissionsTotal: missions.length,
        weeklyExercises,
        weeklyTarget: WEEKLY_TARGET,
        joinedAt: profile.joinedAt,
      })
    }, 1500)
    return () => {
      if (parentTimerRef.current) clearTimeout(parentTimerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid, profile, result, missions, weeklyExercises])

  const loginWithGoogle = async () => {
    setAuthError(null)
    try {
      await signInWithGoogle()
      // subscribeToAuthChanges дээрх callback үлдсэн ажлыг хийнэ
    } catch (err) {
      console.error(err)
      setAuthError(err instanceof Error ? err.message : 'Google-ээр нэвтрэхэд алдаа гарлаа.')
    }
  }

  const logout = () => {
    signOutUser()
  }

  const updateQuestionnaire = (patch: Partial<QuestionnaireData>) => setQuestionnaire((q) => ({ ...q, ...patch }))

  const runAnalysis = async () => {
    const { result: r, aiPowered } = await computeResultWithAI(questionnaire)
    setResult(r)
    setResultIsAIPowered(aiPowered)
    trackEvent(AnalyticsEvents.ANALYSIS_COMPLETED, { ai_powered: aiPowered, growth_score: r.growthScore })
    setQuestionnaireDone(true)
    setProfile((p) => ({
      ...p,
      age: questionnaire.age ?? p.age,
      gender: questionnaire.gender ?? p.gender,
      height: questionnaire.height ?? p.height,
      weight: questionnaire.weight ?? p.weight,
      goal: questionnaire.goal ?? p.goal,
    }))
    setProgressHistory([
      {
        label: 'Эхлэл',
        height: questionnaire.height ?? 0,
        weight: questionnaire.weight ?? 0,
        growthScore: r.growthScore,
        sleep: questionnaire.sleepDuration ?? 0,
        water: questionnaire.waterIntake ?? 0,
        exerciseMin: 0,
      },
    ])
  }

  const addExp = (amount: number) => {
    setProfile((p) => {
      let exp = p.exp + amount
      let level = p.level
      let expToNext = p.expToNext
      if (exp < 0) exp = 0
      while (exp >= expToNext) {
        exp -= expToNext
        level += 1
        expToNext = Math.round(expToNext * 1.15)
      }
      return { ...p, exp, level, expToNext }
    })
    if (amount > 0) {
      setSeasonExp((s) => s + amount)
    }
  }

  const updateAvatar = (avatar: UserProfile['avatar']) => {
    setProfile((p) => ({ ...p, avatar }))
  }

  const completeOnboarding = () => {
    setProfile((p) => ({ ...p, onboardingSeen: true }))
    trackEvent(AnalyticsEvents.ONBOARDING_COMPLETED)
  }

  const bumpStreakIfFirstActivityToday = () => {
    setProfile((p) => (p.streak === 0 ? { ...p, streak: 1 } : p))
  }

  const toggleMission = (id: string) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m
        const done = !m.done
        addExp(done ? m.exp : -m.exp)
        if (done) trackEvent(AnalyticsEvents.MISSION_COMPLETED, { mission_id: id })
        if (done) bumpStreakIfFirstActivityToday()
        setCounters((c) => ({
          ...c,
          missionsCompleted: Math.max(0, c.missionsCompleted + (done ? 1 : -1)),
          waterMissionsCompleted:
            m.id === 'm2' ? Math.max(0, c.waterMissionsCompleted + (done ? 1 : -1)) : c.waterMissionsCompleted,
        }))
        setWeeklyMissions((w) => Math.max(0, w + (done ? 1 : -1)))
        return { ...m, done }
      })
    )
  }

  const toggleExerciseComplete = (id: string) => {
    setCompletedExerciseIds((prev) => {
      const next = new Set(prev)
      const wasDone = next.has(id)
      if (wasDone) {
        next.delete(id)
      } else {
        next.add(id)
        addExp(10)
        bumpStreakIfFirstActivityToday()
        trackEvent(AnalyticsEvents.EXERCISE_COMPLETED, { exercise_id: id })
      }
      setCounters((c) => ({ ...c, exercisesCompleted: Math.max(0, c.exercisesCompleted + (wasDone ? -1 : 1)) }))
      setWeeklyExercises((w) => Math.max(0, w + (wasDone ? -1 : 1)))
      return next
    })
  }

  const WEEKLY_TARGET = gamificationConfig.weeklyExerciseTarget
  const WEEKLY_REWARD_EXP = gamificationConfig.weeklyExerciseReward
  const WEEKLY_MISSIONS_TARGET = gamificationConfig.weeklyMissionsTarget
  const WEEKLY_MISSIONS_REWARD_EXP = gamificationConfig.weeklyMissionsReward
  const WEEKLY_CHESS_TARGET = gamificationConfig.weeklyChessTarget
  const WEEKLY_CHESS_REWARD_EXP = gamificationConfig.weeklyChessReward

  const claimWeeklyReward = () => {
    if (weeklyClaimed || weeklyExercises < WEEKLY_TARGET) return
    addExp(WEEKLY_REWARD_EXP)
    setWeeklyClaimed(true)
  }

  const claimWeeklyMissionsReward = () => {
    if (weeklyMissionsClaimed || weeklyMissions < WEEKLY_MISSIONS_TARGET) return
    addExp(WEEKLY_MISSIONS_REWARD_EXP)
    setWeeklyMissionsClaimed(true)
  }

  const claimWeeklyChessReward = () => {
    if (weeklyChessClaimed || weeklyChessWins < WEEKLY_CHESS_TARGET) return
    addExp(WEEKLY_CHESS_REWARD_EXP)
    setWeeklyChessClaimed(true)
  }

  const startTrial = () => {
    const ends = new Date()
    ends.setDate(ends.getDate() + 7)
    setProfile((p) => ({ ...p, isPremium: true, trialActive: true, trialEndsAt: ends.toISOString(), planMonths: null }))
    trackEvent(AnalyticsEvents.TRIAL_STARTED)
  }

  const subscribe = (months: number) => {
    setProfile((p) => ({ ...p, isPremium: true, trialActive: false, trialEndsAt: null, planMonths: months }))
    trackEvent(AnalyticsEvents.SUBSCRIBE_CLICKED, { months })
  }

  const cancelPremium = () => {
    setProfile((p) => ({ ...p, isPremium: false, trialActive: false, trialEndsAt: null, planMonths: null }))
  }

  const recordChessWin = (): number | null => {
    if (chessProgress >= TOTAL_CHESS_LEVELS) return null
    const next = chessProgress + 1
    setChessProgress(next)
    setWeeklyChessWins((w) => w + 1)
    addExp(5)
    trackEvent(AnalyticsEvents.CHESS_GAME_WON, { level: next })
    if (next % LEVELS_PER_RANK === 0) {
      const rank = next / LEVELS_PER_RANK
      addExp(rankUnlockExp(rank))
      trackEvent(AnalyticsEvents.PLANET_UNLOCKED, { rank })
      return rank
    }
    return null
  }

  const achievements: Achievement[] = useMemo(() => {
    const progressFor = (metric: string) => {
      switch (metric) {
        case 'questionnaire':
          return questionnaireDone ? 1 : 0
        case 'firstExercise':
          return Math.min(1, counters.exercisesCompleted)
        case 'water':
          return counters.waterMissionsCompleted
        case 'streak':
          return profile.streak
        case 'exercises50':
          return counters.exercisesCompleted
        case 'streak30':
          return profile.streak
        default:
          return 0
      }
    }
    return achievementDefs.map((def) => {
      const progress = Math.min(def.goal, progressFor(def.metric))
      return { id: def.id, title: def.title, desc: def.desc, icon: def.icon, goal: def.goal, progress, unlocked: progress >= def.goal }
    })
  }, [questionnaireDone, counters, profile.streak])

  const adminEmail = (import.meta.env.VITE_ADMIN_EMAIL || '').trim().toLowerCase()
  const isAdmin = Boolean(adminEmail) && profile.email.trim().toLowerCase() === adminEmail

  const value = useMemo(
    () => ({
      isAuthenticated,
      authLoading,
      authError,
      firebaseConfigured: firebaseReady,
      isAdmin,
      uid,
      loginWithGoogle,
      logout,
      questionnaire,
      updateQuestionnaire,
      questionnaireDone,
      result,
      resultIsAIPowered,
      runAnalysis,
      profile,
      addExp,
      updateAvatar,
      completeOnboarding,
      missions,
      toggleMission,
      completedExerciseIds,
      toggleExerciseComplete,
      achievements,
      progressHistory,
      chessProgress,
      recordChessWin,
      weeklyExercises,
      weeklyTarget: WEEKLY_TARGET,
      weeklyClaimed,
      claimWeeklyReward,
      weeklyMissions,
      weeklyMissionsTarget: WEEKLY_MISSIONS_TARGET,
      weeklyMissionsClaimed,
      claimWeeklyMissionsReward,
      weeklyChessWins,
      weeklyChessTarget: WEEKLY_CHESS_TARGET,
      weeklyChessClaimed,
      claimWeeklyChessReward,
      seasonExp,
      seasonTiers: gamificationConfig.seasonTiers,
      startTrial,
      subscribe,
      cancelPremium,
    }),
    [
      isAuthenticated,
      authLoading,
      authError,
      isAdmin,
      uid,
      questionnaire,
      questionnaireDone,
      result,
      resultIsAIPowered,
      profile,
      completedExerciseIds,
      achievements,
      progressHistory,
      chessProgress,
      weeklyExercises,
      weeklyClaimed,
      weeklyMissions,
      weeklyMissionsClaimed,
      weeklyChessWins,
      weeklyChessClaimed,
      seasonExp,
      gamificationConfig,
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
