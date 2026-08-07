import { collection, doc, getDocs, limit, orderBy, query, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { AvatarConfig } from '../types'

export interface LeaderboardEntry {
  uid: string
  avatar: AvatarConfig
  level: number
  streak: number
  score: number
}

/** Хэрэглэгч бүр зөвхөн ӨӨРИЙН бичлэгийг бичнэ (Firestore Rules-ээр хамгаалагдсан).
 *  Нэр, и-мэйл огт хадгалагдахгүй — зөвхөн avatar + тоон үзүүлэлт. */
export async function updateLeaderboardEntry(uid: string, avatar: AvatarConfig, level: number, exp: number, streak: number) {
  if (!db) return
  const score = level * 100000 + exp
  try {
    await setDoc(
      doc(db, 'ondor_leaderboard', uid),
      { avatar, level, streak, score, updatedAt: serverTimestamp() },
      { merge: true }
    )
  } catch (err) {
    console.error('Failed to update leaderboard entry', err)
  }
}

export async function fetchTopLeaderboard(count = 20): Promise<LeaderboardEntry[]> {
  if (!db) return []
  try {
    const q = query(collection(db, 'ondor_leaderboard'), orderBy('score', 'desc'), limit(count))
    const snap = await getDocs(q)
    return snap.docs.map((d) => ({ uid: d.id, ...(d.data() as Omit<LeaderboardEntry, 'uid'>) }))
  } catch (err) {
    console.error('Failed to fetch leaderboard', err)
    return []
  }
}
