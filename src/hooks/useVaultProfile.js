import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { db, firebaseReady } from '../lib/firebase'

const SAVED_KEY = 'lanka-vault-saved-pillars'
const PASSPORT_KEY = 'lanka-vault-passport-v1'
const TOTAL_PLATES = 12

const INITIAL_PASSPORT = {
  chronicles: [],
  crafts: [],
  mapSites: [],
  quizBest: 0,
  quizDone: false,
}

function readJson(key, fallback, validate) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    if (validate && !validate(parsed)) return fallback
    return parsed
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    return
  }
}

const isIdList = (v) => Array.isArray(v)
const isPassport = (v) =>
  Boolean(
    v &&
      typeof v === 'object' &&
      Array.isArray(v.chronicles) &&
      Array.isArray(v.crafts) &&
      Array.isArray(v.mapSites) &&
      typeof v.quizBest === 'number',
  )

const union = (a, b) => [...new Set([...(a || []), ...(b || [])])]

function mergePassport(a, b) {
  return {
    chronicles: union(a?.chronicles, b?.chronicles),
    crafts: union(a?.crafts, b?.crafts),
    mapSites: union(a?.mapSites, b?.mapSites),
    quizBest: Math.max(a?.quizBest || 0, b?.quizBest || 0),
    quizDone: Boolean(a?.quizDone || b?.quizDone),
  }
}

export function useVaultProfile(user) {
  const [savedIds, setSavedIds] = useState(() => readJson(SAVED_KEY, [], isIdList))
  const [passport, setPassport] = useState(() => readJson(PASSPORT_KEY, INITIAL_PASSPORT, isPassport))
  const [syncing, setSyncing] = useState(false)

  const savedRef = useRef(savedIds)
  const passportRef = useRef(passport)
  const mergedUidRef = useRef(null)

  useEffect(() => {
    savedRef.current = savedIds
    writeJson(SAVED_KEY, savedIds)
  }, [savedIds])

  useEffect(() => {
    passportRef.current = passport
    writeJson(PASSPORT_KEY, passport)
  }, [passport])

  const pushProfile = useCallback(
    (uid, nextSaved, nextPassport) => {
      if (!firebaseReady || !db || !uid) return
      setDoc(
        doc(db, 'vaultProfiles', uid),
        {
          email: user?.email || '',
          savedIds: nextSaved,
          passport: nextPassport,
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      ).catch(() => {})
    },
    [user],
  )

  useEffect(() => {
    const uid = user?.uid
    if (!firebaseReady || !db || !uid) {
      mergedUidRef.current = null
      return undefined
    }

    queueMicrotask(() => setSyncing(true))
    const ref = doc(db, 'vaultProfiles', uid)

    const unsub = onSnapshot(
      ref,
      (snap) => {
        setSyncing(false)
        const remote = snap.exists() ? snap.data() : null
        const remoteSaved = Array.isArray(remote?.savedIds) ? remote.savedIds : []
        const remotePassport = isPassport(remote?.passport) ? remote.passport : INITIAL_PASSPORT

        if (mergedUidRef.current !== uid) {
          mergedUidRef.current = uid
          const mergedSaved = union(savedRef.current, remoteSaved)
          const mergedPass = mergePassport(passportRef.current, remotePassport)
          setSavedIds(mergedSaved)
          setPassport(mergedPass)
          const differs =
            !snap.exists() ||
            mergedSaved.length !== remoteSaved.length ||
            mergedPass.chronicles.length !== remotePassport.chronicles.length ||
            mergedPass.crafts.length !== remotePassport.crafts.length ||
            mergedPass.mapSites.length !== remotePassport.mapSites.length ||
            mergedPass.quizBest !== remotePassport.quizBest ||
            mergedPass.quizDone !== remotePassport.quizDone
          if (differs) {
            setDoc(
              ref,
              {
                email: user?.email || '',
                savedIds: mergedSaved,
                passport: mergedPass,
                updatedAt: serverTimestamp(),
              },
              { merge: true },
            ).catch(() => {})
          }
          return
        }

        if (remote) {
          setSavedIds(remoteSaved)
          setPassport(remotePassport)
        }
      },
      () => setSyncing(false),
    )

    return () => unsub()
  }, [user])

  const uid = user?.uid || null

  const toggleSave = useCallback(
    (id) => {
      setSavedIds((prev) => {
        const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        pushProfile(uid, next, passportRef.current)
        return next
      })
    },
    [uid, pushProfile],
  )

  const dropSaved = useCallback(
    (id) => {
      setSavedIds((prev) => {
        if (!prev.includes(id)) return prev
        const next = prev.filter((item) => item !== id)
        pushProfile(uid, next, passportRef.current)
        return next
      })
    },
    [uid, pushProfile],
  )

  const addPassportItem = useCallback(
    (field, id) => {
      if (!id) return
      setPassport((prev) => {
        if (prev[field].includes(id)) return prev
        const next = { ...prev, [field]: [...prev[field], id] }
        pushProfile(uid, savedRef.current, next)
        return next
      })
    },
    [uid, pushProfile],
  )

  const markChronicle = useCallback((id) => addPassportItem('chronicles', id), [addPassportItem])
  const markCraft = useCallback((id) => addPassportItem('crafts', id), [addPassportItem])
  const markMapSite = useCallback((id) => addPassportItem('mapSites', id), [addPassportItem])

  const recordQuiz = useCallback(
    (score) => {
      setPassport((prev) => {
        const next = {
          ...prev,
          quizDone: true,
          quizBest: Math.max(prev.quizBest, score),
        }
        pushProfile(uid, savedRef.current, next)
        return next
      })
    },
    [uid, pushProfile],
  )

  const resetPassport = useCallback(() => {
    setPassport(INITIAL_PASSPORT)
    pushProfile(uid, savedRef.current, INITIAL_PASSPORT)
  }, [uid, pushProfile])

  const passportSummary = useMemo(() => {
    const chronicleCount = passport.chronicles.length
    const craftCount = passport.crafts.length
    const mapCount = passport.mapSites.length
    const explored = Math.min(TOTAL_PLATES, chronicleCount + craftCount + mapCount)

    const stamps = [
      {
        id: 'stone-chronicler',
        title: 'Stone Chronicler',
        code: 'LV-STP-01',
        goal: 'View 2+ Chronicles',
        progress: `${Math.min(chronicleCount, 2)} / 2`,
        unlocked: chronicleCount >= 2,
      },
      {
        id: 'craft-archivist',
        title: 'Craft Archivist',
        code: 'LV-STP-02',
        goal: 'Open 3+ Craft Stories',
        progress: `${Math.min(craftCount, 3)} / 3`,
        unlocked: craftCount >= 3,
      },
      {
        id: 'island-cartographer',
        title: 'Island Cartographer',
        code: 'LV-STP-03',
        goal: 'Explore 3+ Map Sites',
        progress: `${Math.min(mapCount, 3)} / 3`,
        unlocked: mapCount >= 3,
      },
      {
        id: 'heritage-scholar',
        title: 'Heritage Scholar',
        code: 'LV-STP-04',
        goal: 'Score 4/5+ on Quiz',
        progress: passport.quizDone ? `Best ${passport.quizBest} / 5` : '0 / 5',
        unlocked: passport.quizBest >= 4,
      },
    ]

    return {
      chronicleCount,
      craftCount,
      mapCount,
      quizBest: passport.quizBest,
      quizDone: passport.quizDone,
      explored,
      totalPlates: TOTAL_PLATES,
      stamps,
      unlockedCount: stamps.filter((s) => s.unlocked).length,
      synced: Boolean(firebaseReady && uid),
      syncing,
      markChronicle,
      markCraft,
      markMapSite,
      recordQuiz,
      resetPassport,
    }
  }, [passport, uid, syncing, markChronicle, markCraft, markMapSite, recordQuiz, resetPassport])

  return {
    savedIds,
    toggleSave,
    dropSaved,
    passport: passportSummary,
  }
}
