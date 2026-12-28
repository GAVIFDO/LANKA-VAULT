import { useCallback } from 'react'
import { useStorage } from './useStorage'

const SAVED_KEY = 'lanka-vault-saved-pillars'
const isIdList = (v) => Array.isArray(v)

export function useSaved() {
  const [savedIds, setSavedIds] = useStorage(SAVED_KEY, [], isIdList)

  const toggleSave = useCallback((id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }, [setSavedIds])

  const dropSaved = useCallback((id) => {
    setSavedIds((prev) => prev.filter((item) => item !== id))
  }, [setSavedIds])

  return { savedIds, toggleSave, dropSaved }
}
