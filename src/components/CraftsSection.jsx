import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bookmark, MapPin, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { CRAFTS_ARCHIVE, CRAFT_CATEGORIES } from '../data/archiveData'
import { CraftMotif } from './HeritageMotifs'

const STATUS_LABEL = {
  Protected: 'PROTECTED',
  Endangered: 'ENDANGERED',
  Thriving: 'LIVING',
}

const DARK_STATUS_STYLES = {
  Protected: 'border-[#C9A875]/45 text-[#C9A875]',
  Endangered: 'border-[#A84A2F]/65 text-[#D87556]',
  Thriving: 'border-[#8FAE92]/45 text-[#A9C4AB]',
}

const LIGHT_STATUS_STYLES = {
  Protected: 'border-[#9A7B4F]/45 bg-[#9A7B4F]/10 text-[#765C36]',
  Endangered: 'border-[#A84A2F]/45 bg-[#A84A2F]/10 text-[#8F3A22]',
  Thriving: 'border-[#4E6B52]/40 bg-[#4E6B52]/10 text-[#3B543E]',
}

function CraftGalleryCard({ entry, saved, onToggleSave, onOpen }) {
  const statusText = STATUS_LABEL[entry.status] || entry.status.toUpperCase()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <article
        role="button"
        tabIndex={0}
        onClick={() => onOpen(entry)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onOpen(entry)
          }
        }}
        className="group flex h-full cursor-pointer flex-col justify-between border border-[#D8CEBD]/20 bg-[#1D1A16] p-5 text-left transition-colors hover:border-[#C9A875]/55 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A875]"
      >
        <div>
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C9A875]">
              {entry.catalogId}
            </span>
            <div className="flex items-center gap-3">
              <span
                className={`font-mono-tech border px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] ${
                  DARK_STATUS_STYLES[entry.status] || DARK_STATUS_STYLES.Protected
                }`}
              >
                {statusText}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleSave(entry.id)
                }}
                className={`transition-colors ${
                  saved ? 'text-[#A84A2F]' : 'text-[#D8CEBD]/60 hover:text-[#F5F0E6]'
                }`}
                aria-label={saved ? `Remove ${entry.title} from saved items` : `Save ${entry.title}`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {entry.image ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D8CEBD]/20 bg-[#15120F]">
              <img
                src={entry.image}
                alt={entry.imageAlt || entry.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          ) : (
            <CraftMotif motif={entry.motif} dark />
          )}

          <p className="font-mono-tech mt-5 text-[9.5px] uppercase tracking-[0.18em] text-[#D8CEBD]/60">
            {entry.category}
          </p>
          <h3 className="font-display mt-1.5 text-[25px] font-normal leading-[1.14] tracking-[-0.015em] text-[#F5F0E6]">
            {entry.title}
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#D8CEBD]/70">{entry.subtitle}</p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#D8CEBD]/18 pt-4">
          <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[#C9A875]">
            <MapPin className="h-3 w-3 text-[#A84A2F]" />
            {entry.district}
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

function StoryReaderModal({ entry, saved, onToggleSave, onClose }) {
  useEffect(() => {
    if (!entry) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [entry, onClose])

  return createPortal(
    <AnimatePresence>
      {entry && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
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
            className="absolute inset-0 bg-[#1D1A16]/78 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid max-h-[90svh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#D8CEBD] bg-[#F5F0E6] text-[#231F1A] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:overflow-hidden"
          >
            <div className="relative border-b border-[#D8CEBD] bg-[#ECE4D4] md:border-b-0 md:border-r">
              {entry.image ? (
                <div className="relative h-64 w-full md:h-full md:min-h-[520px]">
                  <img
                    src={entry.image}
                    alt={entry.imageAlt || entry.title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16]/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="font-mono-tech absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[#F5F0E6]">
                    <span>{entry.district}</span>
                    <span>{entry.era}</span>
                  </div>
                </div>
              ) : (
                <div className="h-64 md:h-full md:min-h-[520px]">
                  <CraftMotif motif={entry.motif} tall />
                </div>
              )}
            </div>

            <div className="flex max-h-[90svh] flex-col justify-between overflow-y-auto p-6 sm:p-9">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[#D8CEBD] pb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                      {entry.catalogId}
                    </span>
                    <span
                      className={`font-mono-tech border px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] ${
                        LIGHT_STATUS_STYLES[entry.status] || LIGHT_STATUS_STYLES.Protected
                      }`}
                    >
                      {STATUS_LABEL[entry.status] || entry.status.toUpperCase()}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#D8CEBD] text-[#6B6255] transition-colors hover:border-[#231F1A] hover:text-[#231F1A]"
                    aria-label="Close modal"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h2
                  id="story-reader-title"
                  className="font-display mt-5 text-3xl font-normal leading-[1.08] tracking-[-0.015em] text-[#231F1A] sm:text-4xl"
                >
                  {entry.title}
                </h2>
                <p className="font-mono-tech mt-2 text-[10px] uppercase tracking-[0.14em] text-[#6B6255]">
                  {entry.district} · {entry.coordinates}
                </p>

                <p className="mt-5 text-[14px] leading-[1.72] text-[#231F1A]/85">
                  {entry.history}
                </p>

                <div className="mt-7">
                  <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                    Three-Step Traditional Process
                  </p>
                  <div className="divide-y divide-[#D8CEBD] border-y border-[#D8CEBD]">
                    {entry.steps.map((s) => (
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

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onToggleSave(entry.id)}
                  className={`inline-flex items-center gap-2 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    saved
                      ? 'border-[#A84A2F] bg-[#A84A2F] text-[#F5F0E6]'
                      : 'border-[#231F1A] text-[#231F1A] hover:bg-[#1D1A16] hover:text-[#F5F0E6]'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                  <span>{saved ? 'Saved to Collection' : 'Bookmark Story'}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#6B6255] transition-colors hover:text-[#231F1A]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export default function CraftsSection({
  savedIds,
  onToggleSave,
  selectedCraftId,
  onSelectCraft,
}) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [localSelectedId, setLocalSelectedId] = useState(null)

  const effectiveSelectedId = selectedCraftId !== undefined ? selectedCraftId : localSelectedId
  const selectedEntry = useMemo(
    () => CRAFTS_ARCHIVE.find((item) => item.id === effectiveSelectedId) || null,
    [effectiveSelectedId],
  )

  const handleOpen = (entry) => {
    if (onSelectCraft) {
      onSelectCraft(entry.id)
    } else {
      setLocalSelectedId(entry.id)
    }
  }

  const handleClose = () => {
    if (onSelectCraft) {
      onSelectCraft(null)
    } else {
      setLocalSelectedId(null)
    }
  }

  const filteredEntries = useMemo(() => {
    if (activeCategory === 'All') return CRAFTS_ARCHIVE
    return CRAFTS_ARCHIVE.filter((entry) => entry.filters.includes(activeCategory))
  }, [activeCategory])

  return (
    <section
      id="crafts"
      className="relative scroll-mt-20 bg-[#1D1A16] px-5 py-20 text-[#F5F0E6] sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#C9A875]">
              Volume II / Living Crafts &amp; Folklore Gallery
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,3.7rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#F5F0E6]">
              Hands, Looms &amp; <span className="italic text-[#C9A875]">Oral Verse</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#D8CEBD]/75">
            Step inside the dark exhibition room cataloging six Sri Lankan guilds and folklore
            lineages. Select any plate to inspect its full printed placard.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap items-center gap-6 border-b border-[#D8CEBD]/20"
          role="tablist"
          aria-label="Filter crafts and folklore archive"
        >
          {CRAFT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-3 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  isActive ? 'text-[#F5F0E6]' : 'text-[#D8CEBD]/55 hover:text-[#F5F0E6]'
                }`}
              >
                {category}
                {isActive && (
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
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredEntries.map((entry) => (
              <CraftGalleryCard
                key={entry.id}
                entry={entry}
                saved={savedIds.includes(entry.id)}
                onToggleSave={onToggleSave}
                onOpen={handleOpen}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <StoryReaderModal
        entry={selectedEntry}
        saved={selectedEntry ? savedIds.includes(selectedEntry.id) : false}
        onToggleSave={onToggleSave}
        onClose={handleClose}
      />
    </section>
  )
}
