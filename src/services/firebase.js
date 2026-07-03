import { initializeApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from 'firebase/auth'

const firebaseConfig = {
  apiKey:            "AIzaSyB-sPfctWspYE6P685LyuTveFR7bEFrAFs",
  authDomain:        "invoice-pro-c1a7f.firebaseapp.com",
  projectId:         "invoice-pro-c1a7f",
  storageBucket:     "invoice-pro-c1a7f.firebasestorage.app",
  messagingSenderId: "135738433655",
  appId:             "1:135738433655:web:8b76d00174f3755b646672"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)

// Google Provider
const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({ prompt: 'select_account' })

// Google Login Function
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider)
    const idToken = await result.user.getIdToken()
    return {
      success: true,
      idToken,
      user: {
        name:  result.user.displayName,
        email: result.user.email,
        photo: result.user.photoURL
      }
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Firebase Logout
export const firebaseSignOut = async () => {
  try { await signOut(auth) } catch (e) { console.error(e) }
}

export default app