import { initializeApp, getApps } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getMessaging, isSupported, type Messaging } from 'firebase/messaging'
import { getAnalytics, isSupported as analyticsSupported, type Analytics } from 'firebase/analytics'

// Эдгээр утгыг .env файлдаа тавина (README.md-ийн "Firebase тохируулах" хэсгийг үзнэ үү).
// Firebase console.firebase.google.com дээрх төслийнхөө Web App тохиргооноос авна.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const firebaseReady = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)

// .env тохируулаагүй үед (жишээ нь энэ кодыг эхлээд үзэж байгаа хүн) апп бүхэлдээ
// цоожлогдохгүй байхын тулд firebaseReady-г шалгаад ашиглана — доор AppContext-с харна уу.
let app: ReturnType<typeof initializeApp> | null = null
if (firebaseReady) {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
}

// Firestore-ийн "Database ID" (Console дээр шинэ database үүсгэхдээ "(default)"-с
// өөр нэр өгсөн бол энд заавал бичих ёстой, жишээ нь "undur-2").
const databaseId = import.meta.env.VITE_FIREBASE_DATABASE_ID

export const auth = app ? getAuth(app) : null
export const db = app ? (databaseId ? getFirestore(app, databaseId) : getFirestore(app)) : null
export const googleProvider = new GoogleAuthProvider()

/** Push notification (FCM) зарим browser/орчинд дэмжигдэхгүй байж болох тул
 *  isSupported()-ээр шалгаад, аюулгүйгээр null буцаана. */
export async function getMessagingInstance(): Promise<Messaging | null> {
  if (!app) return null
  try {
    const supported = await isSupported()
    if (!supported) return null
    return getMessaging(app)
  } catch {
    return null
  }
}

let analyticsInstance: Analytics | null | undefined
/** Firebase Analytics-ийг лааз (lazy) байдлаар үүсгэнэ — server-side render
 *  эсвэл дэмжигдэхгүй орчинд аюулгүйгээр null буцаана. */
export async function getAnalyticsInstance(): Promise<Analytics | null> {
  if (analyticsInstance !== undefined) return analyticsInstance
  if (!app) {
    analyticsInstance = null
    return null
  }
  try {
    const supported = await analyticsSupported()
    analyticsInstance = supported ? getAnalytics(app) : null
  } catch {
    analyticsInstance = null
  }
  return analyticsInstance
}
