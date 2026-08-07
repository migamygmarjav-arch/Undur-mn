import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'
import type {
  QuestionnaireData,
  GrowthResult,
  UserProfile,
  Mission,
  ProgressPoint,
} from '../types'

export interface SyncedUserData {
  profile: UserProfile
  questionnaire: QuestionnaireData
  questionnaireDone: boolean
  result: GrowthResult | null
  missions: Mission[]
  completedExerciseIds: string[]
  progressHistory: ProgressPoint[]
  chessProgress: number
  weekKey: string
  weeklyExercises: number
  weeklyClaimed: boolean
  weeklyMissions: number
  weeklyMissionsClaimed: boolean
  weeklyChessWins: number
  weeklyChessClaimed: boolean
  seasonMonthKey: string
  seasonExp: number
  counters: {
    missionsCompleted: number
    exercisesCompleted: number
    waterMissionsCompleted: number
  }
}

/** UID тус бүрт "ondor_users/{uid}" гэсэн нэг баримт бичиг (document) ашиглана.
 *  Тусдаа коллекц ашигласнаар ижил Firebase project-ыг хуваалцаж буй бусад апп
 *  (жишээ нь EruulMN)-тай өгөгдөл огт холилдохгүй. Ижил Google акаунтаар өөр
 *  төхөөрөмжөөс ороход яг энэ баримтыг уншиж, төлөв сэргэнэ. */
export async function loadUserData(uid: string): Promise<SyncedUserData | null> {
  if (!db) return null
  const snap = await getDoc(doc(db, 'ondor_users', uid))
  if (!snap.exists()) return null
  const data = snap.data()
  return {
    ...data,
    completedExerciseIds: data.completedExerciseIds ?? [],
  } as SyncedUserData
}

export async function saveUserData(uid: string, data: SyncedUserData): Promise<void> {
  if (!db) return
  await setDoc(
    doc(db, 'ondor_users', uid),
    { ...data, updatedAt: serverTimestamp() },
    { merge: true }
  )
}
