/* eslint-disable no-undef */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js')
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js')

// ⚠️ Энэ файлд БОДИТ Firebase config-оо бичих ёстой (VITE_ env хувьсагч
// энд ХҮРЭХГҮЙ — service worker нь Vite build-ийн гадна, өөрөө орж ирдэг
// статик файл тул утгуудыг шууд бич). README-ийг үзнэ үү.
firebase.initializeApp({
  apiKey: 'AIzaSyC71T-y1lUaGK5_DJMLrI_BbAOTE1oV9MQ',
  authDomain: 'undur-c2cb9.firebaseapp.com',
  projectId: 'undur-c2cb9',
  storageBucket: 'undur-c2cb9.firebasestorage.app',
  messagingSenderId: '316520019199',
  appId: '1:316520019199:web:4c138be898fd64368f48ca',
})

const messaging = firebase.messaging()

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'ӨНДӨР'
  const body = payload.notification?.body || ''
  self.registration.showNotification(title, {
    body,
    icon: '/favicon.svg',
  })
})
