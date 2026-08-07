import { logEvent as firebaseLogEvent } from 'firebase/analytics'
import { getAnalyticsInstance } from './firebase'

/** Апп доторх чухал үйлдлүүдийг бүртгэнэ (Firebase Analytics руу). Analytics
 *  дэмжигдэхгүй орчинд (эсвэл Firebase тохируулагдаагүй бол) чимээгүй алгасна. */
export async function trackEvent(name: string, params?: Record<string, string | number | boolean>) {
  try {
    const analytics = await getAnalyticsInstance()
    if (!analytics) return
    firebaseLogEvent(analytics, name, params)
  } catch (err) {
    console.error('Analytics event failed', name, err)
  }
}

export const AnalyticsEvents = {
  QUESTIONNAIRE_STARTED: 'questionnaire_started',
  QUESTIONNAIRE_COMPLETED: 'questionnaire_completed',
  ANALYSIS_COMPLETED: 'analysis_completed',
  EXERCISE_COMPLETED: 'exercise_completed',
  MISSION_COMPLETED: 'mission_completed',
  CHESS_GAME_WON: 'chess_game_won',
  CHESS_GAME_LOST: 'chess_game_lost',
  PLANET_UNLOCKED: 'planet_unlocked',
  SUBSCRIBE_CLICKED: 'subscribe_clicked',
  TRIAL_STARTED: 'trial_started',
  AVATAR_UPDATED: 'avatar_updated',
  ONBOARDING_COMPLETED: 'onboarding_completed',
} as const
