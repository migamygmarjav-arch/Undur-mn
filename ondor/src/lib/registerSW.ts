/** Offline cache-ийн service worker-ийг бүртгэнэ. Firebase Messaging-ийн
 *  service worker (firebase-messaging-sw.js)-тэй scope зөрчилдөхгүйн тулд
 *  тэрхүү файлыг notifications.ts дотор тусдаа scope-той бүртгэдэг —
 *  доор харна уу. */
export function registerServiceWorker() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch((err) => {
      console.error('Service worker бүртгэхэд алдаа гарлаа', err)
    })
  })
}
