import type { AvatarConfig } from '../types'

export const skinTones = ['#FFDFC4', '#F0C8A0', '#E0AC79', '#C68642', '#8D5524', '#5C3A21']

export const hairColors = ['#2B1B0E', '#4A2E1A', '#7B4B2A', '#B8752E', '#D4A63A', '#E8E8E8', '#7B5CF0', '#3D7CF7']

export const outfitColors = ['#7B5CF0', '#3D7CF7', '#3FD08C', '#F79A1E', '#F4586A', '#2B1B4C', '#1B2A4C', '#E8E8E8']

export const bgColors = ['#EAE5FF', '#DCEBFF', '#DFFBEA', '#FFEBD1', '#FFE1E4', '#F4F2FF', '#FFF7E0', '#E5F9F0']

export const hairStyles: { key: AvatarConfig['hairStyle']; label: string }[] = [
  { key: 'bald', label: 'Хөрсгөл' },
  { key: 'buzz', label: 'Маш богино' },
  { key: 'short', label: 'Богино' },
  { key: 'shortSide', label: 'Хажуу хэвтээ' },
  { key: 'spiky', label: 'Мохоо сүлбээ' },
  { key: 'mohawk', label: 'Мохоук' },
  { key: 'curlyShort', label: 'Богино буржгар' },
  { key: 'curlyLong', label: 'Урт буржгар' },
  { key: 'wavyMedium', label: 'Долгиолог' },
  { key: 'straightLong', label: 'Урт шулуун' },
  { key: 'longSidePart', label: 'Урт хажуу хэвтээ' },
  { key: 'ponytail', label: 'Сүүлт' },
  { key: 'highPonytail', label: 'Өндөр сүүлт' },
  { key: 'pigtails', label: 'Хос сүүлт' },
  { key: 'bun', label: 'Бөмбөлөг' },
  { key: 'bob', label: 'Боб' },
  { key: 'afro', label: 'Афро' },
  { key: 'braids', label: 'Гульдмай' },
  { key: 'bangs', label: 'Хальс' },
  { key: 'undercut', label: 'Андеркат' },
]

export const eyeStyles: { key: AvatarConfig['eyeStyle']; label: string }[] = [
  { key: 'dot', label: 'Энгийн' },
  { key: 'happy', label: 'Баяртай' },
  { key: 'sparkle', label: 'Гялалзсан' },
  { key: 'sleepy', label: 'Нойрмог' },
  { key: 'wink', label: 'Хужирдсан' },
  { key: 'wide', label: 'Том' },
  { key: 'narrow', label: 'Нарийн' },
  { key: 'hearts', label: 'Зүрхэн' },
  { key: 'stars', label: 'Одон' },
  { key: 'cat', label: 'Муурын' },
  { key: 'cross', label: 'Гайхсан X' },
  { key: 'closedSmile', label: 'Хаалттай инээд' },
  { key: 'surprised', label: 'Гайхсан' },
  { key: 'angry', label: 'Уурласан' },
  { key: 'sad', label: 'Гунигтай' },
  { key: 'sideGlance', label: 'Хажуу тийш' },
  { key: 'lashes', label: 'Сормуустай' },
  { key: 'almond', label: 'Бүйлсэн' },
  { key: 'droopy', label: 'Унжсан' },
  { key: 'doubleBlink', label: 'Давхар' },
]

export const mouthStyles: { key: AvatarConfig['mouthStyle']; label: string }[] = [
  { key: 'smile', label: 'Инээмсэглэл' },
  { key: 'bigsmile', label: 'Том инээд' },
  { key: 'neutral', label: 'Тайван' },
  { key: 'surprised', label: 'Гайхсан' },
  { key: 'smirk', label: 'Илбэн инээд' },
  { key: 'laughOpen', label: 'Хөнгөн инээд' },
  { key: 'tongueOut', label: 'Хэл гаргасан' },
  { key: 'smug', label: 'Бардам' },
  { key: 'pouty', label: 'Уруул түрүү' },
  { key: 'whistle', label: 'Исгэрсэн' },
  { key: 'grinTeeth', label: 'Шүдэн инээд' },
  { key: 'smallO', label: 'Жижиг O' },
  { key: 'flatSerious', label: 'Ноцтой' },
  { key: 'smirkRight', label: 'Баруун илбэн' },
  { key: 'smirkLeft', label: 'Зүүн илбэн' },
  { key: 'kiss', label: 'Үнсэлт' },
  { key: 'wavy', label: 'Долгион' },
  { key: 'gasp', label: 'Амьсгаа' },
  { key: 'contentLine', label: 'Сэтгэл ханамжтай' },
  { key: 'bigLaughTeeth', label: 'Их шүдэн инээд' },
]

export const accessories: { key: AvatarConfig['accessory']; label: string }[] = [
  { key: 'none', label: 'Байхгүй' },
  { key: 'glasses', label: 'Нүдний шил' },
  { key: 'sunglasses', label: 'Нарны шил' },
  { key: 'headband', label: 'Толгойн боолт' },
  { key: 'cap', label: 'Малгай' },
  { key: 'beanie', label: 'Бини малгай' },
  { key: 'bandana', label: 'Бандана' },
  { key: 'bow', label: 'Зангиа гоёл' },
  { key: 'earrings', label: 'Ээмэг' },
  { key: 'flower', label: 'Цэцэг' },
  { key: 'headphones', label: 'Чихэвч' },
  { key: 'crown', label: 'Титэм' },
  { key: 'halo', label: 'Гэрэлт цагираг' },
  { key: 'ribbon', label: 'Тууз' },
  { key: 'starClip', label: 'Одон хавчаар' },
  { key: 'catEars', label: 'Муурын чих' },
  { key: 'scarf', label: 'Ороолт' },
  { key: 'necklace', label: 'Зүүлт' },
  { key: 'monocle', label: 'Нэг нүдний шил' },
  { key: 'partyHat', label: 'Баярын малгай' },
]

export function defaultAvatar(gender: 'эрэгтэй' | 'эмэгтэй' = 'эрэгтэй'): AvatarConfig {
  return {
    skinTone: skinTones[1],
    hairStyle: gender === 'эмэгтэй' ? 'straightLong' : 'short',
    hairColor: hairColors[1],
    eyeStyle: 'happy',
    mouthStyle: 'smile',
    outfitColor: outfitColors[0],
    accessory: 'none',
    bgColor: bgColors[0],
  }
}

export function randomAvatar(): AvatarConfig {
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]
  return {
    skinTone: pick(skinTones),
    hairStyle: pick(hairStyles).key,
    hairColor: pick(hairColors),
    eyeStyle: pick(eyeStyles).key,
    mouthStyle: pick(mouthStyles).key,
    outfitColor: pick(outfitColors),
    accessory: pick(accessories).key,
    bgColor: pick(bgColors),
  }
}
