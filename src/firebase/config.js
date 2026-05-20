import { initializeApp } from 'firebase/app'
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  getFirestore,
  onSnapshot,
  setDoc,
} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
)

let db = null
let firestoreApi = null

export async function initFirebase() {
  if (!isFirebaseConfigured || db) {
    return db ? { db, ...firestoreApi } : null
  }

  try {
    const app = initializeApp(firebaseConfig)
    db = getFirestore(app)
    firestoreApi = {
      collection,
      doc,
      setDoc,
      deleteDoc,
      getDocs,
      onSnapshot,
    }
    return { db, ...firestoreApi }
  } catch {
    console.warn(
      'Firebase indisponible. Installez le package : npm install firebase'
    )
    return null
  }
}

export function getDb() {
  return db
}

export function getFirestoreApi() {
  return firestoreApi
}
