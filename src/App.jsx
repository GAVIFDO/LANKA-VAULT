import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'
import AuthModal from './components/AuthModal'
import ChroniclesSection from './components/ChroniclesSection'
import CraftsSection from './components/CraftsSection'
import Footer from './components/Footer'
import GlossaryStrip from './components/GlossaryStrip'
import HeritageMap from './components/HeritageMap'
import Hero from './components/Hero'
import MemoryWall from './components/MemoryWall'
import Navbar from './components/Navbar'
import PillarsSection from './components/PillarsSection'
import QuizCard from './components/QuizCard'
import SearchModal from './components/SearchModal'
import TimelineSection from './components/TimelineSection'
import { SavedDrawer, SubmitStoryModal } from './components/VaultModals'
import { CRAFTS } from './data/crafts'
import { PILLARS } from './data/nav'
import { CHRONICLES } from './data/sites'
import { ERAS } from './data/timeline'
import { useAudioGuide } from './hooks/useAudioGuide'
import { useAuth } from './hooks/useAuth'
import { useMemories } from './hooks/useMemories'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useVaultProfile } from './hooks/useVaultProfile'

const TRACKED_IDS = ['overview', 'archive', 'atlas', 'chronicles', 'crafts', 'timeline']

function App() {
  const { activeId, goTo } = useScrollSpy(TRACKED_IDS)
  const auth = useAuth()
  const { savedIds, toggleSave, dropSaved, passport } = useVaultProfile(auth.user)
  const memoryStore = useMemories(auth.user)
  const audio = useAudioGuide()
  const [savedOpen, setSavedOpen] = useState(false)
  const [submitOpen, setSubmitOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [craftId, setCraftId] = useState(null)
  const [eraId, setEraId] = useState(ERAS[0].id)
  const [mapFocus, setMapFocus] = useState(null)

  useEffect(() => {
    const onKey = (e) => {
      const target = e.target
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSavedOpen(false)
        setSubmitOpen(false)
        setAuthOpen(false)
        setCraftId(null)
        setSearchOpen((prev) => !prev)
      } else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !typing) {
        if (savedOpen || submitOpen || authOpen || craftId || searchOpen) return
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [savedOpen, submitOpen, authOpen, craftId, searchOpen])

  const handleToggleSave = useCallback((id) => {
    const adding = !savedIds.includes(id)
    toggleSave(id)
    if (adding && id.startsWith('chr-')) passport.markChronicle(id)
  }, [savedIds, toggleSave, passport])

  const openChronicle = useCallback((id) => {
    passport.markChronicle(id)
    goTo('chronicles', id)
  }, [goTo, passport])

  const openCraft = useCallback((id) => {
    if (id) passport.markCraft(id)
    goTo('crafts')
    setCraftId(id)
  }, [goTo, passport])

  const openMapSite = useCallback((id) => {
    goTo('atlas')
    setMapFocus({ id, seq: Date.now() })
  }, [goTo])

  const openEra = useCallback((id) => {
    setEraId(id)
    goTo('timeline')
  }, [goTo])

  const onSearchPick = useCallback((entry) => {
    if (entry.kind === 'chronicle') openChronicle(entry.targetId)
    else if (entry.kind === 'craft') openCraft(entry.targetId)
    else if (entry.kind === 'map') openMapSite(entry.targetId)
    else if (entry.kind === 'era') openEra(entry.targetId)
  }, [openChronicle, openCraft, openMapSite, openEra])

  const removeMemory = useCallback(async (item) => {
    await memoryStore.deleteMemory(item)
    dropSaved(item.id)
  }, [memoryStore, dropSaved])

  const savedItems = useMemo(() => {
    const memoryItems = memoryStore.memories.map((item) => ({
      id: item.id,
      catalogId: item.category.toUpperCase(),
      title: item.name,
      subtitle: item.text.length > 96 ? `${item.text.slice(0, 96)}...` : item.text,
      coordinates: item.district,
      target: 'memories',
    }))
    return [...PILLARS, ...CHRONICLES, ...CRAFTS, ...memoryItems].filter((item) =>
      savedIds.includes(item.id),
    )
  }, [savedIds, memoryStore.memories])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100svh] bg-[#F5F0E6] text-[#231F1A]">
        <Navbar
          activeId={activeId}
          onNav={goTo}
          savedCount={savedItems.length}
          onOpenSaved={() => setSavedOpen(true)}
          onOpenSubmit={() => setSubmitOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          user={auth.user}
          onOpenAuth={() => setAuthOpen(true)}
        />

        <main>
          <Hero onNav={goTo} />
          <PillarsSection savedIds={savedIds} toggleSave={handleToggleSave} />
          <HeritageMap
            onOpenChronicle={openChronicle}
            onOpenCraft={openCraft}
            focusReq={mapFocus}
            onExploreSite={passport.markMapSite}
          />
          <ChroniclesSection
            savedIds={savedIds}
            toggleSave={handleToggleSave}
            audio={audio}
            onExploreChronicle={passport.markChronicle}
          />
          <CraftsSection
            savedIds={savedIds}
            toggleSave={handleToggleSave}
            craftId={craftId}
            onSelectCraft={(id) => {
              if (id) passport.markCraft(id)
              setCraftId(id)
            }}
            audio={audio}
          />
          <GlossaryStrip audio={audio} />
          <TimelineSection eraId={eraId} onSelectEra={setEraId} />
          <QuizCard onCompleteQuiz={passport.recordQuiz} />
          <MemoryWall
            memoryStore={memoryStore}
            onDelete={removeMemory}
            savedIds={savedIds}
            toggleSave={handleToggleSave}
            onOpenSaved={() => setSavedOpen(true)}
            user={auth.user}
            onOpenAuth={() => setAuthOpen(true)}
          />
        </main>

        <Footer onNav={goTo} />

        <SavedDrawer
          open={savedOpen}
          onClose={() => setSavedOpen(false)}
          items={savedItems}
          onRemove={handleToggleSave}
          onNav={goTo}
          passport={passport}
          user={auth.user}
          onOpenAuth={() => {
            setSavedOpen(false)
            setAuthOpen(true)
          }}
        />

        <SubmitStoryModal open={submitOpen} onClose={() => setSubmitOpen(false)} />
        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onPick={onSearchPick}
        />
        <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} auth={auth} />
      </div>
    </MotionConfig>
  )
}

export default App
