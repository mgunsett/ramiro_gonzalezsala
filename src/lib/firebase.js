import { initializeApp } from 'firebase/app'
import { getFirestore, doc, collection } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// Identifica a este jugador dentro del proyecto Firebase compartido
// (varias landings usan el mismo proyecto, namespaceado por slug en Firestore/Storage)
export const PLAYER_SLUG = import.meta.env.VITE_PLAYER_SLUG || ''

const requiredKeys = ['apiKey', 'projectId']
export const isFirebaseConfigured =
  requiredKeys.every((k) => Boolean(firebaseConfig[k])) && Boolean(PLAYER_SLUG)

const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null
export const db = app ? getFirestore(app) : null
export const auth = app ? getAuth(app) : null
export const storage = app ? getStorage(app) : null

// Doc de partidos ('last' | 'next') namespaceado bajo el jugador actual
export function playerMatchDoc(slot) {
  return doc(db, 'players', PLAYER_SLUG, 'matches', slot)
}

// Números del DT con su equipo ('coach'): los carga el panel, la landing solo los lee
export function playerStatsDoc(id) {
  return doc(db, 'players', PLAYER_SLUG, 'stats', id)
}

// Publicaciones de Instagram cargadas a mano desde /admin
// Firestore: players/{slug}/instagram/{id} · Storage: players/{slug}/instagram/{archivo}
export function playerInstagramCol() {
  return collection(db, 'players', PLAYER_SLUG, 'instagram')
}
export const INSTAGRAM_STORAGE_DIR = () => `players/${PLAYER_SLUG}/instagram`
