import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from './firebase'
import { seasonTiers as defaultSeasonTiers, type SeasonTier } from '../data/seasonTiers'

export interface GamificationConfig {
  weeklyExerciseTarget: number
  weeklyExerciseReward: number
  weeklyMissionsTarget: number
  weeklyMissionsReward: number
  weeklyChessTarget: number
  weeklyChessReward: number
  seasonTiers: SeasonTier[]
}

export const defaultGamificationConfig: GamificationConfig = {
  weeklyExerciseTarget: 5,
  weeklyExerciseReward: 50,
  weeklyMissionsTarget: 20,
  weeklyMissionsReward: 40,
  weeklyChessTarget: 3,
  weeklyChessReward: 35,
  seasonTiers: defaultSeasonTiers,
}

export async function loadGamificationConfig(): Promise<GamificationConfig> {
  if (!db) return defaultGamificationConfig
  try {
    const snap = await getDoc(doc(db, 'ondor_config', 'gamification'))
    if (!snap.exists()) return defaultGamificationConfig
    const data = snap.data() as Partial<GamificationConfig>
    return { ...defaultGamificationConfig, ...data }
  } catch (err) {
    console.error('Failed to load gamification config, using defaults', err)
    return defaultGamificationConfig
  }
}

export async function saveGamificationConfig(config: GamificationConfig): Promise<boolean> {
  if (!db) return false
  try {
    await setDoc(doc(db, 'ondor_config', 'gamification'), config)
    return true
  } catch (err) {
    console.error('Failed to save gamification config', err)
    return false
  }
}
