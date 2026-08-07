import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth'
import { auth, googleProvider, firebaseReady } from './firebase'

export { firebaseReady }

export async function signInWithGoogle(): Promise<User> {
  if (!auth) {
    throw new Error(
      'Firebase тохируулагдаагүй байна. .env файлдаа VITE_FIREBASE_* хувьсагчдыг тавина уу (README-г үзнэ үү).'
    )
  }
  const result = await signInWithPopup(auth, googleProvider)
  return result.user
}

export async function signOutUser(): Promise<void> {
  if (!auth) return
  await signOut(auth)
}

/** Firebase-ийн нэвтрэлтийн төлөв өөрчлөгдөх бүрт дуудагдана — апп ачаалахад
 *  автоматаар өмнөх session-ийг сэргээхэд ашиглагдана. */
export function subscribeToAuthChanges(callback: (user: User | null) => void) {
  if (!auth) {
    callback(null)
    return () => {}
  }
  return onAuthStateChanged(auth, callback)
}
