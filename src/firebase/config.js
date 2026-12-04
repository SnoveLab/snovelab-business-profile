import { initializeApp } from 'firebase/app'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore'

const env = import.meta.env

// Saat development, default-nya memakai Firebase Emulator (project "demo-snovelab").
// Untuk produksi, isi variabel VITE_FIREBASE_* di .env.local (lihat .env.example).
const useEmulator = env.VITE_USE_EMULATOR ? env.VITE_USE_EMULATOR === 'true' : env.DEV

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || 'demo-api-key',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'demo-snovelab',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || 'demo-snovelab.appspot.com',
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

if (useEmulator) {
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
  console.info('🔧 Terhubung ke Firestore Emulator')
}

export { db }
