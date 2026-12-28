import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  increment,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore'
import { useCallback, useEffect, useState } from 'react'
import { SEED_MEMORIES } from '../data/memories'
import { CURATOR_EMAIL, db, firebaseReady } from '../lib/firebase'
import { useStorage } from './useStorage'

const isMemoryList = (v) => Array.isArray(v) && v.length > 0
const isArray = (v) => Array.isArray(v)

export function useMemories(user) {
  const [localMemories, setLocalMemories] = useStorage(
    'lanka-vault-memories-v1',
    SEED_MEMORIES,
    isMemoryList,
  )
  const [localVotedIds, setLocalVotedIds] = useStorage('lanka-vault-memory-votes-v1', [], isArray)
  const [localDeltas, setLocalDeltas] = useState({})
  const [cloudMemories, setCloudMemories] = useState([])
  const [cloudLoaded, setCloudLoaded] = useState(!firebaseReady)

  useEffect(() => {
    if (!firebaseReady || !db) return undefined
    const q = query(collection(db, 'memories'), orderBy('createdAtMs', 'desc'))
    return onSnapshot(
      q,
      (snap) => {
        const rows = snap.docs.map((d) => {
          const data = d.data()
          const upvotedBy = Array.isArray(data.upvotedBy) ? data.upvotedBy : []
          return {
            id: d.id,
            name: data.name || 'Visitor',
            district: data.district || 'Colombo',
            category: data.category || 'Family Memory',
            text: data.text || '',
            createdAt: data.createdAt || '',
            createdAtMs: data.createdAtMs || 0,
            authorUid: data.authorUid || '',
            authorEmail: data.authorEmail || '',
            votes: typeof data.votes === 'number' ? data.votes : upvotedBy.length,
            upvotedBy,
            isCloud: true,
          }
        })
        setCloudMemories(rows)
        setCloudLoaded(true)
      },
      () => setCloudLoaded(true),
    )
  }, [])

  const useCloud = firebaseReady && cloudLoaded && cloudMemories.length > 0
  const memories = firebaseReady
    ? (cloudMemories.length > 0 ? cloudMemories : SEED_MEMORIES)
    : localMemories

  const isVoted = useCallback(
    (item) => {
      if (item.isCloud) {
        return Boolean(user?.uid && item.upvotedBy?.includes(user.uid))
      }
      return localVotedIds.includes(item.id)
    },
    [user, localVotedIds],
  )

  const getVoteCount = useCallback(
    (item) => {
      if (item.isCloud) return Math.max(0, item.votes || 0)
      return Math.max(0, (item.votes || 0) + (localDeltas[item.id] || 0))
    },
    [localDeltas],
  )

  const canDelete = useCallback(
    (item) => {
      if (item.isCloud) {
        if (!user) return false
        return (
          item.authorUid === user.uid ||
          user.email?.toLowerCase() === CURATOR_EMAIL
        )
      }
      return Boolean(item.isUser)
    },
    [user],
  )

  const addMemory = useCallback(
    async ({ name, district, category, text }) => {
      const cleanName = name.trim()
      const cleanDistrict = district.trim() || 'Colombo'
      const cleanText = text.trim()
      const createdAt = new Date().toISOString().slice(0, 10)

      if (firebaseReady && db) {
        if (!user) throw new Error('Sign in to publish to the live ledger.')
        await addDoc(collection(db, 'memories'), {
          name: cleanName,
          district: cleanDistrict,
          category,
          text: cleanText,
          createdAt,
          createdAtMs: Date.now(),
          authorUid: user.uid,
          authorEmail: user.email || '',
          upvotedBy: [user.uid],
          votes: 1,
        })
        return 'cloud'
      }

      const item = {
        id: `mem-user-${Date.now()}`,
        name: cleanName,
        district: cleanDistrict,
        category,
        text: cleanText,
        createdAt,
        authorEmail: user?.email || '',
        votes: 1,
        isUser: true,
      }
      setLocalMemories((prev) => [item, ...prev])
      setLocalVotedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]))
      return 'local'
    },
    [user, setLocalMemories, setLocalVotedIds],
  )

  const toggleVote = useCallback(
    async (item) => {
      if (item.isCloud && db) {
        if (!user) return { needsAuth: true }
        const already = Boolean(item.upvotedBy?.includes(user.uid))
        await updateDoc(doc(db, 'memories', item.id), {
          upvotedBy: already ? arrayRemove(user.uid) : arrayUnion(user.uid),
          votes: increment(already ? -1 : 1),
        })
        return { ok: true }
      }

      const already = localVotedIds.includes(item.id)
      setLocalVotedIds((prev) =>
        already ? prev.filter((v) => v !== item.id) : [...prev, item.id],
      )
      setLocalDeltas((prev) => ({
        ...prev,
        [item.id]: (prev[item.id] || 0) + (already ? -1 : 1),
      }))
      return { ok: true }
    },
    [user, localVotedIds, setLocalVotedIds],
  )

  const deleteMemory = useCallback(
    async (item) => {
      if (item.isCloud && db) {
        await deleteDoc(doc(db, 'memories', item.id))
        return
      }
      setLocalMemories((prev) => prev.filter((row) => row.id !== item.id))
    },
    [setLocalMemories],
  )

  return {
    memories,
    cloudMode: firebaseReady,
    hasCloudEntries: useCloud,
    cloudLoaded,
    isVoted,
    getVoteCount,
    canDelete,
    addMemory,
    toggleVote,
    deleteMemory,
  }
}
