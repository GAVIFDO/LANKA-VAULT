import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import ChroniclesSection from './components/ChroniclesSection'
import CraftsSection from './components/CraftsSection'
import Footer from './components/Footer'
import HeritageMap from './components/HeritageMap'
import Hero from './components/Hero'
import MemoryWall from './components/MemoryWall'
import Navbar from './components/Navbar'
import PillarsSection from './components/PillarsSection'
import QuizCard from './components/QuizCard'
import TimelineSection from './components/TimelineSection'
import { SavedDrawer, SubmitStoryModal } from './components/VaultModals'
import {
  ARCHIVE_PILLARS,
  CHRONICLES,
  CRAFTS_ARCHIVE,
  SEED_MEMORIES,
} from './data/archiveData'

const STORAGE_KEY = 'lanka-vault-saved-pillars'
const MEMORIES_STORAGE_KEY = 'lanka-vault-memories-v1'

function readSavedIds() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function readMemories() {
  try {
    const raw = window.localStorage.getItem(MEMORIES_STORAGE_KEY)
    if (!raw) return SEED_MEMORIES
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_MEMORIES
  } catch {
    return SEED_MEMORIES
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('overview')
  const [savedIds, setSavedIds] = useState(readSavedIds)
  const [memories, setMemories] = useState(readMemories)
  const [savedOpen, setSavedOpen] = useState(false)
  const [submitOpen, setSubmitOpen] = useState(false)
  const [selectedCraftId, setSelectedCraftId] = useState(null)
  const navLockRef = useRef(0)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds))
    } catch {
      return
    }
  }, [savedIds])

  useEffect(() => {
    try {
      window.localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(memories))
    } catch {
      return
    }
  }, [memories])

  useEffect(() => {
    const tracked = ['overview', 'archive', 'atlas', 'chronicles', 'crafts', 'timeline']

    const onScroll = () => {
      if (Date.now() < navLockRef.current) return
      const marker = window.scrollY + window.innerHeight * 0.34
      let current = 'overview'

      for (const id of tracked) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= marker) {
          current = id
        }
      }

      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleNavigate = useCallback((id) => {
    navLockRef.current = Date.now() + 900
    setActiveSection(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleOpenChronicle = useCallback((chronicleId) => {
    navLockRef.current = Date.now() + 900
    setActiveSection('chronicles')
    const el = document.getElementById(chronicleId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleOpenCraft = useCallback((craftId) => {
    navLockRef.current = Date.now() + 900
    setActiveSection('crafts')
    const el = document.getElementById('crafts')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setSelectedCraftId(craftId)
  }, [])

  const handleToggleSave = useCallback((id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }, [])

  const handleAddMemory = useCallback((entry) => {
    setMemories((prev) => [entry, ...prev])
  }, [])

  const handleDeleteMemory = useCallback((id) => {
    setMemories((prev) => prev.filter((entry) => entry.id !== id))
    setSavedIds((prev) => prev.filter((item) => item !== id))
  }, [])

  const savedItems = useMemo(() => {
    const memoryRecords = memories.map((entry) => ({
      id: entry.id,
      catalogId: entry.category.toUpperCase(),
      title: entry.name,
      subtitle: entry.text.slice(0, 96) + (entry.text.length > 96 ? '...' : ''),
      coordinates: entry.district,
      targetSection: 'memories',
    }))
    return [...ARCHIVE_PILLARS, ...CHRONICLES, ...CRAFTS_ARCHIVE, ...memoryRecords].filter(
      (entry) => savedIds.includes(entry.id),
    )
  }, [savedIds, memories])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100svh] bg-[#F5F0E6] text-[#231F1A]">
        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          savedCount={savedItems.length}
          onOpenSaved={() => setSavedOpen(true)}
          onOpenSubmit={() => setSubmitOpen(true)}
        />

        <main>
          <Hero onNavigate={handleNavigate} />
          <PillarsSection savedIds={savedIds} onToggleSave={handleToggleSave} />
          <HeritageMap
            onOpenChronicle={handleOpenChronicle}
            onOpenCraft={handleOpenCraft}
          />
          <ChroniclesSection savedIds={savedIds} onToggleSave={handleToggleSave} />
          <CraftsSection
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            selectedCraftId={selectedCraftId}
            onSelectCraft={setSelectedCraftId}
          />
          <TimelineSection />
          <QuizCard />
          <MemoryWall
            memories={memories}
            onAddMemory={handleAddMemory}
            onDeleteMemory={handleDeleteMemory}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenSaved={() => setSavedOpen(true)}
          />
        </main>

        <Footer onNavigate={handleNavigate} />

        <SavedDrawer
          open={savedOpen}
          onClose={() => setSavedOpen(false)}
          savedPillars={savedItems}
          onRemove={handleToggleSave}
          onNavigate={handleNavigate}
        />

        <SubmitStoryModal open={submitOpen} onClose={() => setSubmitOpen(false)} />
      </div>
    </MotionConfig>
  )
}
