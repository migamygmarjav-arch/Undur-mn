export interface SeasonTier {
  tier: number
  name: string
  emoji: string
  expRequired: number
}

export const seasonTiers: SeasonTier[] = [
  { tier: 1, name: 'Эхлэгч', emoji: '🌱', expRequired: 0 },
  { tier: 2, name: 'Хүрэл', emoji: '🥉', expRequired: 150 },
  { tier: 3, name: 'Мөнгө', emoji: '🥈', expRequired: 350 },
  { tier: 4, name: 'Алт', emoji: '🥇', expRequired: 650 },
  { tier: 5, name: 'Платин', emoji: '💠', expRequired: 1100 },
  { tier: 6, name: 'Алмаз', emoji: '💎', expRequired: 1700 },
  { tier: 7, name: 'Одон', emoji: '🌟', expRequired: 2500 },
  { tier: 8, name: 'Домог', emoji: '🏆', expRequired: 3500 },
]

export function currentSeasonTier(exp: number): SeasonTier {
  let current = seasonTiers[0]
  for (const t of seasonTiers) {
    if (exp >= t.expRequired) current = t
  }
  return current
}

export function nextSeasonTier(exp: number): SeasonTier | null {
  return seasonTiers.find((t) => t.expRequired > exp) ?? null
}

export function monthLabel(): string {
  const names = [
    '1-р сар', '2-р сар', '3-р сар', '4-р сар', '5-р сар', '6-р сар',
    '7-р сар', '8-р сар', '9-р сар', '10-р сар', '11-р сар', '12-р сар',
  ]
  return names[new Date().getMonth()]
}
