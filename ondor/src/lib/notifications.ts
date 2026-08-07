import { getToken, onMessage, type Unsubscribe } from 'firebase/messaging'
import { doc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { getMessagingInstance, db } from './firebase'

// ⚠️ ТАЙЛБАР: Энэ файл нь хэрэглэгчийн төхөөрөмжийг push notification-д
// "бүртгэдэг" (permission асууж, FCM token авч, Firestore-д хадгалдаг) хэсэг.
// Бодит сануулга (жишээ нь "22:00 болж байна, унтаарай") ИЛГЭЭХИЙН тулд өөр
// зүйл (Firebase Console-с гараар илгээх, эсвэл backend/Cloud Scheduler дээр
// суурилсан автомат систем) шаардлагатай — энэ нь одоогоор хэрэгжээгүй.
// Firebase Console → Cloud Messaging → "New campaign" ашиглаад бүх бүртгэлтэй
// төхөөрөмж рүү шууд илгээж болно (код бичих шаардлагагүй, тест хийхэд тохиромжтой).

export type NotificationPermissionState = 'granted' | 'denied' | 'default' | 'unsupported'

export function getNotificationPermissionState(): NotificationPermissionState {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported'
  return Notification.permission
}

/** Хэрэглэгчээс зөвшөөрөл асууж, FCM token авч, Firestore-д хадгална.
 *  Амжилттай бол token-г, амжилтгүй бол null буцаана. */
export async function enablePushNotifications(uid: string): Promise<string | null> {
  const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY
  if (!vapidKey) {
    console.error('VITE_FIREBASE_VAPID_KEY тохируулагдаагүй байна — README-г үзнэ үү.')
    return null
  }

  const messaging = await getMessagingInstance()
  if (!messaging) return null

  try {
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') return null

    // firebase-messaging-sw.js-ийг тусдаа scope-тойгоор бүртгэж, offline
    // cache-ийн sw.js (/ scope)-той зөрчилдөхөөс сэргийлнэ.
    const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', {
      scope: '/firebase-cloud-messaging-push-scope',
    })

    const token = await getToken(messaging, { vapidKey, serviceWorkerRegistration: registration })
    if (!token) return null

    if (db) {
      await updateDoc(doc(db, 'ondor_users', uid), { fcmTokens: arrayUnion(token) })
    }
    return token
  } catch (err) {
    console.error('Push notification бүртгэхэд алдаа гарлаа', err)
    return null
  }
}

export async function disablePushNotifications(uid: string, token: string): Promise<void> {
  if (!db || !token) return
  try {
    await updateDoc(doc(db, 'ondor_users', uid), { fcmTokens: arrayRemove(token) })
  } catch (err) {
    console.error('Push notification цуцлахад алдаа гарлаа', err)
  }
}

/** Апп нээлттэй үед (foreground) ирсэн мэдэгдлийг сонсоно. */
export async function subscribeForegroundMessages(
  onNotification: (title: string, body: string) => void
): Promise<Unsubscribe | null> {
  const messaging = await getMessagingInstance()
  if (!messaging) return null
  return onMessage(messaging, (payload) => {
    onNotification(payload.notification?.title ?? 'ӨНДӨР', payload.notification?.body ?? '')
  })
}
