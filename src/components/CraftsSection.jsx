import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
  Printer,
  Square,
  Volume2,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { CRAFTS, CRAFT_TABS, STATUS_DARK, STATUS_LABELS, STATUS_LIGHT } from '../data/crafts'
import { useOverlay } from '../hooks/useOverlay'

function CraftCard({ item, saved, toggleSave, onOpen }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <article
        role="button"
        tabIndex={0}
        onClick={() => onOpen(item.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onOpen(item.id)
          }
        }}
        className="vault-card-dark group flex h-full cursor-pointer flex-col justify-between p-5 text-left transition-colors hover:border-[#C9A875]/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A875]"
      >
        <div>
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C9A875]">
              {item.catalogId}
            </span>
            <div className="flex items-center gap-3">
              <span
                className={`font-mono-tech border px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] ${
                  STATUS_DARK[item.status] || STATUS_DARK.Protected
                }`}
              >
                {STATUS_LABELS[item.status] || item.status.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleSave(item.id)
                }}
                className={`transition-colors ${
                  saved ? 'text-[#A84A2F]' : 'text-[#D8CEBD]/60 hover:text-[#F5F0E6]'
                }`}
                aria-label={saved ? `Remove ${item.title} from saved items` : `Save ${item.title}`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#D8CEBD]/20 bg-[#15120F]">
            <img
              src={item.image}
              alt={item.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16]/55 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>

          <p className="font-mono-tech mt-5 text-[9.5px] uppercase tracking-[0.18em] text-[#D8CEBD]/75">
            {item.category}
          </p>
          <h3 className="font-display mt-1.5 text-[25px] font-normal leading-[1.14] tracking-[-0.015em] text-[#F5F0E6]">
            {item.title}
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#D8CEBD]/80">{item.subtitle}</p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#D8CEBD]/18 pt-4">
          <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[#C9A875]">
            <MapPin className="h-3 w-3 text-[#A84A2F]" />
            {item.district}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors group-hover:text-[#C9A875]">
            View Plate
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    </motion.div>
  )
}

function CraftModal({ item, idx, total, onPrev, onNext, saved, toggleSave, onClose, audio }) {
  useOverlay(Boolean(item), onClose)

  useEffect(() => {
    if (!item) return undefined
    const onKey = (e) => {
      const target = e.target
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        onPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        onNext()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [item, onPrev, onNext])

  const playing = Boolean(item && audio?.activeId === item.id)
  const paused = playing && audio.paused

  const onAudioClick = () => {
    if (!item || !audio) return
    if (playing) {
      audio.stop()
      return
    }
    const stepsText = item.steps.map((s) => `Step ${s.step}, ${s.title}. ${s.detail}`).join(' ')
    audio.play(`${item.title}. ${item.district}, ${item.era}. ${item.history} ${stepsText}`, item.id)
  }

  const onPrint = () => {
    window.print()
  }

  return createPortal(
    <AnimatePresence>
      {item && (
        <div
          className="lv-print-root fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-reader-title"
        >
          <motion.button
            type="button"
            aria-label="Close story reader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="lv-no-print absolute inset-0 bg-[#1D1A16]/78 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="vault-card lv-print-placard relative z-10 grid max-h-[90svh] w-full max-w-4xl grid-cols-1 overflow-y-auto text-[#231F1A] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:overflow-hidden"
          >
            <div className="vault-rule lv-print-media relative border-b bg-[#15120F] md:border-b-0 md:border-r">
              <div className="group relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:h-full md:min-h-[520px]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="lv-no-print pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="font-mono-tech lv-print-caption absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[#F5F0E6]">
                  <span>{item.district}</span>
                  <span>{item.era}</span>
                </div>
              </div>
            </div>

            <div className="lv-print-body flex max-h-[90svh] flex-col justify-between overflow-y-auto p-6 sm:p-9">
              <div>
                <div className="vault-rule flex items-start justify-between gap-4 border-b pb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="vault-label">{item.catalogId}</span>
                    <span
                      className={`font-mono-tech border px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] ${
                        STATUS_LIGHT[item.status] || STATUS_LIGHT.Protected
                      }`}
                    >
                      {STATUS_LABELS[item.status] || item.status.toUpperCase()}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="vault-icon-btn lv-no-print h-8 w-8 shrink-0"
                    aria-label="Close modal"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h2
                  id="story-reader-title"
                  className="font-display mt-5 text-3xl font-normal leading-[1.08] tracking-[-0.015em] text-[#231F1A] sm:text-4xl"
                >
                  {item.title}
                </h2>
                <p className="font-mono-tech mt-2 text-[10px] uppercase tracking-[0.14em] text-[#6B6255]">
                  {item.district} · {item.coordinates}
                </p>

                <p className="mt-5 text-[14px] leading-[1.72] text-[#231F1A]/85">{item.history}</p>

                <div className="mt-7">
                  <p className="vault-label mb-3">Three-Step Traditional Process</p>
                  <div className="vault-rule divide-y divide-[#D8CEBD] border-y">
                    {item.steps.map((s) => (
                      <div key={s.step} className="flex gap-4 py-3.5">
                        <span className="font-mono-tech pt-0.5 text-[10.5px] text-[#A84A2F]">
                          {s.step}
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-medium text-[#231F1A]">
                            {s.title}
                          </h3>
                          <p className="mt-0.5 text-[13px] leading-relaxed text-[#6B6255]">
                            {s.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lv-no-print mt-7 space-y-4 pt-2">
                <AnimatePresence>
                  {playing && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-3 border-l-2 border-[#A84A2F] bg-[#ECE4D4]/75 px-3 py-1.5">
                        <span className="inline-flex items-center gap-2 font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[#7C6037]">
                          <span
                            className={`h-1.5 w-1.5 shrink-0 bg-[#A84A2F] ${paused ? 'opacity-50' : 'animate-pulse'}`}
                            aria-hidden="true"
                          />
                          {paused ? 'Audio Guide Paused' : 'Audio Guide Playing'}
                        </span>
                        <button
                          type="button"
                          onClick={audio.togglePause}
                          className="font-mono-tech inline-flex items-center gap-1 text-[9.5px] uppercase tracking-[0.14em] text-[#231F1A] transition-colors hover:text-[#A84A2F]"
                          aria-label={paused ? `Resume audio guide for ${item.title}` : `Pause audio guide for ${item.title}`}
                        >
                          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                          <span>{paused ? 'Resume' : 'Pause'}</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleSave(item.id)}
                    className={
                      saved
                        ? 'inline-flex items-center gap-2 border border-[#A84A2F] bg-[#A84A2F] px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.15em] text-[#F5F0E6]'
                        : 'vault-btn-outline px-4 py-2 text-[10.5px]'
                    }
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                    <span>{saved ? 'Saved' : 'Bookmark'}</span>
                  </button>

                  {audio?.supported && (
                    <button
                      type="button"
                      onClick={onAudioClick}
                      className={`inline-flex items-center gap-2 border px-3.5 py-2 text-[10.5px] font-medium uppercase tracking-[0.15em] transition-colors ${
                        playing
                          ? 'border-[#A84A2F] bg-[#A84A2F]/10 text-[#A84A2F]'
                          : 'border-[#9A7B4F]/55 text-[#231F1A] hover:border-[#231F1A] hover:bg-[#ECE4D4]/75'
                      }`}
                      aria-pressed={playing}
                      aria-label={playing ? `Stop audio guide for ${item.title}` : `Listen to audio guide for ${item.title}`}
                    >
                      {playing ? (
                        <>
                          <span className="inline-flex items-end gap-[2px]" aria-hidden="true">
                            <span className={`lv-audio-bar ${paused ? 'is-paused' : ''}`} style={{ animationDelay: '0ms' }} />
                            <span className={`lv-audio-bar ${paused ? 'is-paused' : ''}`} style={{ animationDelay: '220ms' }} />
                            <span className={`lv-audio-bar ${paused ? 'is-paused' : ''}`} style={{ animationDelay: '440ms' }} />
                          </span>
                          <Square className="h-2.5 w-2.5 fill-current" />
                          <span>Stop</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5 text-[#7C6037]" />
                          <span>Listen</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onPrint}
                    className="inline-flex items-center gap-1.5 border border-[#D8CEBD] px-3.5 py-2 text-[10.5px] font-medium uppercase tracking-[0.15em] text-[#231F1A] transition-colors hover:border-[#231F1A] hover:bg-[#ECE4D4]/75"
                  >
                    <Printer className="h-3.5 w-3.5 text-[#7C6037]" />
                    <span>Print Entry</span>
                  </button>
                </div>

                <div className="vault-rule flex items-center justify-between gap-3 border-t pt-4">
                  <button
                    type="button"
                    onClick={onPrev}
                    className="font-mono-tech group inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.15em] text-[#231F1A] transition-colors hover:text-[#A84A2F]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                    <span>Previous Plate</span>
                  </button>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#7C6037]">
                    0{idx + 1} / 0{total}
                  </span>
                  <button
                    type="button"
                    onClick={onNext}
                    className="font-mono-tech group inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.15em] text-[#231F1A] transition-colors hover:text-[#A84A2F]"
                  >
                    <span>Next Plate</span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function CraftsSection({ savedIds, toggleSave, craftId, onSelectCraft, audio }) {
  const [tab, setTab] = useState('All')
  const [localId, setLocalId] = useState(null)

  const currentId = craftId !== undefined ? craftId : localId
  const activeIdx = useMemo(() => CRAFTS.findIndex((c) => c.id === currentId), [currentId])
  const activeItem = activeIdx >= 0 ? CRAFTS[activeIdx] : null

  const list = useMemo(
    () => (tab === 'All' ? CRAFTS : CRAFTS.filter((c) => c.filters.includes(tab))),
    [tab],
  )

  const openModal = (id) => (onSelectCraft ? onSelectCraft(id) : setLocalId(id))
  const closeModal = () => {
    if (audio && currentId && audio.activeId === currentId) audio.stop()
    if (onSelectCraft) onSelectCraft(null)
    else setLocalId(null)
  }

  const stepCraft = (delta) => {
    if (activeIdx < 0) return
    if (audio && currentId && audio.activeId === currentId) audio.stop()
    const next = CRAFTS[(activeIdx + delta + CRAFTS.length) % CRAFTS.length]
    openModal(next.id)
  }

  return (
    <section
      id="crafts"
      className="relative scroll-mt-20 bg-[#1D1A16] px-5 py-20 text-[#F5F0E6] sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#C9A875]">
              Volume II / Living Crafts &amp; Folklore Gallery
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,3.7rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#F5F0E6]">
              Hands, Looms &amp; <span className="italic text-[#C9A875]">Oral Verse</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#D8CEBD]/80">
            Six Sri Lankan craft guilds and folklore traditions. Filter by discipline and open
            any plate to read its history and three-step making process.
          </p>
        </motion.div>

        <div
          className="mt-10 flex flex-wrap items-center gap-6 border-b border-[#D8CEBD]/20"
          role="tablist"
          aria-label="Filter crafts and folklore archive"
        >
          {CRAFT_TABS.map((name) => {
            const active = tab === name
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(name)}
                className={`vault-tab-dark ${active ? 'is-active' : ''}`}
              >
                {name}
                {active && (
                  <motion.span
                    layoutId="crafts-gallery-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                  />
                )}
              </button>
            )
          })}
        </div>

        <motion.div
          layout
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {list.map((item) => (
              <CraftCard
                key={item.id}
                item={item}
                saved={savedIds.includes(item.id)}
                toggleSave={toggleSave}
                onOpen={openModal}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <CraftModal
        item={activeItem}
        idx={activeIdx}
        total={CRAFTS.length}
        onPrev={() => stepCraft(-1)}
        onNext={() => stepCraft(1)}
        saved={activeItem ? savedIds.includes(activeItem.id) : false}
        toggleSave={toggleSave}
        onClose={closeModal}
        audio={audio}
      />
    </section>
  )
}

export default CraftsSection
