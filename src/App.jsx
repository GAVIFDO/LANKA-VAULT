import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AmbientCanvas from './components/AmbientCanvas'
import ChroniclesSection from './components/ChroniclesSection'
import CraftsSection from './components/CraftsSection'
import Hero from './components/Hero'
import MemoryWall from './components/MemoryWall'
import Navbar from './components/Navbar'
import PillarsSection from './components/PillarsSection'
import QuizCard from './components/QuizCard'
import TechCursor from './components/TechCursor'
import TimelineSection from './components/TimelineSection'
import { SavedDrawer, SubmitStoryModal } from './components/VaultModals'
import { ARCHIVE_PILLARS, CHRONICLES, CRAFTS_ARCHIVE } from './data/archiveData'

const STORAGE_KEY = 'lanka-vault-saved-pillars'
const ALL_SAVABLE_ITEMS = [...ARCHIVE_PILLARS, ...CHRONICLES, ...CRAFTS_ARCHIVE]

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

export default function App() {
  const [activeSection, setActiveSection] = useState('overview')
  const [savedIds, setSavedIds] = useState(readSavedIds)
  const [savedOpen, setSavedOpen] = useState(false)
  const [submitOpen, setSubmitOpen] = useState(false)
  const navLockRef = useRef(0)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds))
    } catch {
      return
    }
  }, [savedIds])

  useEffect(() => {
    const tracked = ['overview', 'archive', 'chronicles', 'crafts', 'timeline']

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

  const handleToggleSave = useCallback((id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }, [])

  const savedItems = useMemo(
    () => ALL_SAVABLE_ITEMS.filter((entry) => savedIds.includes(entry.id)),
    [savedIds],
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100svh] bg-[#0A0A0B] text-[#F4F4F5]">
        <AmbientCanvas />
        <TechCursor />

        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          savedCount={savedItems.length}
          onOpenSaved={() => setSavedOpen(true)}
          onOpenSubmit={() => setSubmitOpen(true)}
        />

        <main className="relative z-10">
          <Hero onNavigate={handleNavigate} />
          <PillarsSection savedIds={savedIds} onToggleSave={handleToggleSave} />
          <ChroniclesSection savedIds={savedIds} onToggleSave={handleToggleSave} />
          <CraftsSection savedIds={savedIds} onToggleSave={handleToggleSave} />
          <TimelineSection />
          <QuizCard />
          <MemoryWall
            savedCount={savedItems.length}
            onOpenSaved={() => setSavedOpen(true)}
          />
        </main>

        <footer className="relative z-10 border-t border-white/[0.07] bg-[#0A0A0B]/70 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <div className="flex flex-col gap-1">
              <span className="font-display text-xs font-semibold tracking-[0.26em] text-[#F4F4F5]">
                LANKA VAULT
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#D4A15A]/80">
                07.8731° N, 80.7718° E · DIGITAL HERITAGE REPOSITORY
              </span>
            </div>
            <div className="font-mono-tech flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00] shadow-[0_0_8px_#FF4D00]" />
                Vault Active
              </span>
              <span className="text-white/20">·</span>
              <span>© 2026 Lanka Vault</span>
            </div>
          </div>
        </footer>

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
