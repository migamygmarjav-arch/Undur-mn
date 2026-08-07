import type { DayNutritionPlan } from '../types'

// Насны ерөнхий зөвлөмжит хэмжээ (10-18 нас, идэвхтэй өсвөр насныханд зориулсан ерөнхий чиглэл).
// Эдгээр нь ерөнхий боловсролын шинжтэй бөгөөд хувь хүний эмнэлгийн зөвлөгөөг орлохгүй.
export const nutritionBasics = {
  calorieRange: '2000–2600 ккал/өдөр (нас, хүйс, идэвхээс хамаарна)',
  protein: '45–65г/өдөр — мах, загас, өндөг, буурцагт ургамал, сүүн бүтээгдэхүүнээс',
  calcium: '1000–1300мг/өдөр — сүү, төмс бүхий ногоо, бяслаг, йогуртаас',
  vitaminD: '600–1000 IU/өдөр — нарны гэрэл, загас, өндөгний шар, D аминдэмээр баяжуулсан сүүнээс',
  water: '6–8 аяга (1.5–2Л)/өдөр',
}

const mealPool = {
  breakfast: [
    { items: ['Овъёосон будаа сүүтэй', 'Банана', 'Самар'], calories: 380 },
    { items: ['Өндөгний омлет', 'Бүхэл будаат талх', 'Улаан лооль'], calories: 420 },
    { items: ['Йогурт', 'Жимс холимог', 'Чиа үр'], calories: 340 },
    { items: ['Сүүтэй цай', 'Бууз (уураг ихтэй)', 'Хүнсний ногоо'], calories: 450 },
    { items: ['Сүүтэй цай', 'Боорцог', 'Ааруул'], calories: 400 },
    { items: ['Гурилтай шөл', 'Ааруул'], calories: 430 },
  ],
  lunch: [
    { items: ['Цагаан будаа', 'Дулаан шарсан тахиа', 'Хүнсний ногоо'], calories: 620 },
    { items: ['Гурил будаа', 'Загас', 'Салад'], calories: 580 },
    { items: ['Гоймон', 'Мах', 'Лууван, эрдэнэ шиш'], calories: 600 },
    { items: ['Шөл', 'Бууз', 'Хүнсний ногооны салад'], calories: 560 },
    { items: ['Цуйван (мах, гоймонтой)', 'Хүнсний ногоо'], calories: 640 },
    { items: ['Гурилтай шөл (мах, төмстэй)', 'Салад'], calories: 590 },
    { items: ['Хуушуур', 'Хүнсний ногооны салад'], calories: 610 },
  ],
  snack: [
    { items: ['Алим', 'Самар холимог'], calories: 180 },
    { items: ['Йогурт', 'Мөөгөнцөр жимс'], calories: 160 },
    { items: ['Сүү', 'Овъёосны бялуу'], calories: 200 },
    { items: ['Пянз', 'Жүрж'], calories: 170 },
    { items: ['Ааруул', 'Алим'], calories: 150 },
    { items: ['Боорцог', 'Сүү'], calories: 190 },
    { items: ['Бяслаг', 'Жимс'], calories: 175 },
  ],
  dinner: [
    { items: ['Хүнсний ногооны шарсан', 'Загас', 'Кинва'], calories: 520 },
    { items: ['Сүүтэй будаа', 'Өндөг'], calories: 480 },
    { items: ['Шарсан төмс', 'Тахианы цээж', 'Ногоо'], calories: 540 },
    { items: ['Шөл', 'Бүхэл будаат талх'], calories: 460 },
    { items: ['Бантан (гурилтай зутан)', 'Ногоо'], calories: 470 },
    { items: ['Цуйван', 'Салад'], calories: 550 },
  ],
}

const tips = [
  'Унтахаас 2 цагийн өмнө хүнд хоол хэрэглэхгүй байхыг зорь.',
  'Өсөлтөд чухал кальци, Д аминдэмийг өдөр бүр авахыг санаарай.',
  'Дасгал хийхээс өмнө хөнгөн зууш идэж эрчим хүчээ нөхөж болно.',
  'Цагаан цардуул бага, уураг, ногоо ихтэй хоолыг илүүд үз.',
  'Ус уухаа бүү мартаарай — ялангуяа дасгалын өдрүүдэд илүү их хэрэгтэй.',
  'Өглөөний цайг алгасахгүй байх нь өдрийн эрч хүчийг тэнцвэржүүлнэ.',
  'Чихэрлэг ундаан оронд ус, шингэн сүү сонгоорой.',
]

function buildDay(day: number): DayNutritionPlan {
  const b = mealPool.breakfast[day % mealPool.breakfast.length]
  const l = mealPool.lunch[day % mealPool.lunch.length]
  const s = mealPool.snack[day % mealPool.snack.length]
  const d = mealPool.dinner[day % mealPool.dinner.length]
  const total = b.calories + l.calories + s.calories + d.calories

  return {
    day,
    targetCalories: total,
    protein: nutritionBasics.protein,
    calcium: nutritionBasics.calcium,
    vitaminD: nutritionBasics.vitaminD,
    meals: [
      { meal: 'Өглөөний хоол', items: b.items, calories: b.calories },
      { meal: 'Өдрийн хоол', items: l.items, calories: l.calories },
      { meal: 'Зууш', items: s.items, calories: s.calories },
      { meal: 'Оройн хоол', items: d.items, calories: d.calories },
    ],
    tip: tips[day % tips.length],
  }
}

export const nutritionPlans: DayNutritionPlan[] = Array.from({ length: 30 }, (_, i) => buildDay(i + 1))

export const nutritionPlanForDay = (day: number) => nutritionPlans[(day - 1) % nutritionPlans.length]

export const growthVitamins = [
  { name: 'D аминдэм', why: 'Ясны кальци шингээлтийг дэмжиж, ясны эрүүл хөгжилд чухал', sources: ['Нарны гэрэл', 'Загас', 'Өндөгний шар', 'Баяжуулсан сүү'] },
  { name: 'Кальци', why: 'Ясны нягтралыг нэмэгдүүлж, өсөлтийн үед ясыг бэхжүүлнэ', sources: ['Сүү', 'Йогурт', 'Бяслаг', 'Ногоон навчит хүнсний ногоо'] },
  { name: 'Уураг', why: 'Булчин, эд эсийн өсөлт, сэргэлтэд шаардлагатай', sources: ['Мах', 'Загас', 'Өндөг', 'Буурцагт ургамал', 'Самар'] },
  { name: 'Цайр (Zinc)', why: 'Дархлаа, эсийн хуваагдал, өсөлтийн процесст оролцоно', sources: ['Мах', 'Самар', 'Бүхэл үр тариа'] },
  { name: 'Төмөр', why: 'Хүчилтөрөгч тээвэрлэлт, эрч хүчний түвшинд чухал', sources: ['Улаан мах', 'Ногоон навчит хүнсний ногоо', 'Буурцаг'] },
  { name: 'Магни', why: 'Ясны бүтэц, булчингийн ажиллагааг дэмжинэ', sources: ['Самар', 'Үр тариа', 'Ногоон хүнсний ногоо'] },
]
