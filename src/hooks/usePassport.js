import { useCallback, useMemo } from 'react'
import { useStorage } from './useStorage'

const KEY = 'lanka-vault-passport-v1'
const TOTAL_PLATES = 12

const INITIAL = {
  chronicles: [],
  crafts: [],
  mapSites: [],
  quizBest: 0,
  quizDone: false,
}

const isPassport = (v) =>
  Boolean(
    v &&
      typeof v === 'object' &&
      Array.isArray(v.chronicles) &&
      Array.isArray(v.crafts) &&
      Array.isArray(v.mapSites) &&
      typeof v.quizBest === 'number',
  )

export function usePassport() {
  const [state, setState] = useStorage(KEY, INITIAL, isPassport)

  const addItem = useCallback(
    (field, id) => {
      if (!id) return
      setState((prev) =>
        prev[field].includes(id) ? prev : { ...prev, [field]: [...prev[field], id] },
      )
    },
    [setState],
  )

  const markChronicle = useCallback((id) => addItem('chronicles', id), [addItem])
  const markCraft = useCallback((id) => addItem('crafts', id), [addItem])
  const markMapSite = useCallback((id) => addItem('mapSites', id), [addItem])

  const recordQuiz = useCallback(
    (score) => {
      setState((prev) => ({
        ...prev,
        quizDone: true,
        quizBest: Math.max(prev.quizBest, score),
      }))
    },
    [setState],
  )

  const resetPassport = useCallback(() => {
    setState(INITIAL)
  }, [setState])

  const summary = useMemo(() => {
    const chronicleCount = state.chronicles.length
    const craftCount = state.crafts.length
    const mapCount = state.mapSites.length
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
        progress: state.quizDone ? `Best ${state.quizBest} / 5` : '0 / 5',
        unlocked: state.quizBest >= 4,
      },
    ]

    const unlockedCount = stamps.filter((s) => s.unlocked).length

    return {
      chronicleCount,
      craftCount,
      mapCount,
      quizBest: state.quizBest,
      quizDone: state.quizDone,
      explored,
      totalPlates: TOTAL_PLATES,
      stamps,
      unlockedCount,
    }
  }, [state])

  return {
    ...summary,
    markChronicle,
    markCraft,
    markMapSite,
    recordQuiz,
    resetPassport,
  }
}
