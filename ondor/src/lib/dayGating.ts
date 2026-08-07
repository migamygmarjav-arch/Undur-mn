import type { UserProfile } from '../types'

/** Багцын хугацаанаас хамаарсан нийт нээгдэх өдрийн дээд хязгаар. */
export function planDayCap(profile: UserProfile): number {
  if (profile.planMonths === 1) return 30
  if (profile.planMonths === 3) return 90
  if (profile.planMonths === 6) return 180
  if (profile.planMonths === 12) return 365
  if (profile.trialActive) return 7
  return 3
}

/** Элссэнээс хойш хэдэн бүтэн хоног өнгөрснийг тооцно (өнөөдөр = 0). */
export function daysSinceJoin(joinedAt: string): number {
  const joined = new Date(joinedAt)
  joined.setHours(0, 0, 0, 0)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diffMs = today.getTime() - joined.getTime()
  return Math.max(0, Math.floor(diffMs / 86400000))
}

/** Өнөөдрийн байдлаар хэдэн хоногийн төлөвлөгөө нээгдсэнийг тооцно —
 *  1-р өдөр элссэн даруйдаа нээгдэнэ, дараагийн өдрүүд шинэ хуанлийн өдөр
 *  болох бүрд нэгээр нэмэгдэнэ, багцын нийт урттай (30/90/180/365) хязгаарлагдана. */
export function unlockedDayCount(profile: UserProfile, totalDays: number): number {
  const cap = planDayCap(profile)
  const bySchedule = daysSinceJoin(profile.joinedAt) + 1
  return Math.min(bySchedule, cap, totalDays)
}
