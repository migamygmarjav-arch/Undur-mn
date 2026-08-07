import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'

export interface ParentSummary {
  age: number
  gender: string
  height: number
  weight: number
  growthScore: number | null
  level: number
  exp: number
  streak: number
  todayMissionsDone: number
  todayMissionsTotal: number
  weeklyExercises: number
  weeklyTarget: number
  joinedAt: string
}

/** Эцэг эхэд харуулахад ЗОХИСТОЙ хэмжээний өгөгдөл л дамжуулна — нэр, и-мэйл,
 *  асуулгын дэлгэрэнгүй хариулт зэрэг энд ОРОХГҮЙ. */
export async function updateParentSummary(uid: string, summary: ParentSummary) {
  if (!db) return
  try {
    await setDoc(doc(db, 'ondor_parent_links', uid), { ...summary, updatedAt: serverTimestamp() }, { merge: true })
  } catch (err) {
    console.error('Failed to update parent summary', err)
  }
}

export async function fetchParentSummary(code: string): Promise<ParentSummary | null> {
  if (!db) return null
  const trimmed = code.trim()
  if (!trimmed) return null
  try {
    const snap = await getDoc(doc(db, 'ondor_parent_links', trimmed))
    if (!snap.exists()) return null
    return snap.data() as ParentSummary
  } catch (err) {
    console.error('Failed to fetch parent summary', err)
    return null
  }
}
