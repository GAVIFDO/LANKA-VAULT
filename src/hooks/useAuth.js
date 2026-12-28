import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { useCallback, useEffect, useState } from 'react'
import { auth, CURATOR_EMAIL, firebaseReady, googleProvider } from '../lib/firebase'

export function formatAuthError(err) {
  const code = err?.code || ''
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password') {
    return 'Email or password did not match our records.'
  }
  if (code === 'auth/user-not-found') {
    return 'No account was found for that email address.'
  }
  if (code === 'auth/email-already-in-use') {
    return 'An account already exists for that email address.'
  }
  if (code === 'auth/weak-password') {
    return 'Password should be at least 6 characters.'
  }
  if (code === 'auth/invalid-email') {
    return 'Enter a valid email address.'
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Google sign-in window was closed before completing.'
  }
  if (code === 'auth/unauthorized-domain') {
    return 'This domain is not authorized for Google sign-in in Firebase Console.'
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many attempts. Wait a moment and try again.'
  }
  return err?.message || 'Authentication request failed. Try again.'
}

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(firebaseReady)

  useEffect(() => {
    if (!firebaseReady || !auth) return undefined
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser || null)
      setLoading(false)
    })
  }, [])

  const signIn = useCallback(async (email, password) => {
    if (!auth) throw new Error('Firebase is not configured.')
    return signInWithEmailAndPassword(auth, email.trim(), password)
  }, [])

  const signUp = useCallback(async (displayName, email, password) => {
    if (!auth) throw new Error('Firebase is not configured.')
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password)
    const cleanName = displayName.trim()
    if (cleanName) {
      await updateProfile(cred.user, { displayName: cleanName })
      setUser({ ...cred.user, displayName: cleanName })
    }
    return cred
  }, [])

  const signInWithGoogle = useCallback(async () => {
    if (!auth || !googleProvider) throw new Error('Firebase is not configured.')
    return signInWithPopup(auth, googleProvider)
  }, [])

  const resetPassword = useCallback(async (email) => {
    if (!auth) throw new Error('Firebase is not configured.')
    return sendPasswordResetEmail(auth, email.trim())
  }, [])

  const logOut = useCallback(async () => {
    if (!auth) return
    await signOut(auth)
  }, [])

  const isCurator = Boolean(user?.email && user.email.toLowerCase() === CURATOR_EMAIL)

  return {
    user,
    loading,
    enabled: firebaseReady,
    isCurator,
    signIn,
    signUp,
    signInWithGoogle,
    resetPassword,
    logOut,
  }
}
