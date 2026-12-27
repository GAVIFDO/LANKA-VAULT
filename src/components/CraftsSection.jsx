import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bookmark, MapPin, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { CRAFTS_ARCHIVE, CRAFT_CATEGORIES } from '../data/archiveData'
import { CraftMotif } from './HeritageMotifs'

const STATUS_STYLES = {
  Thriving: 'border-[#4E6B52]/40 bg-[#4E6B52]/10 text-[#3B543E]',
  Endangered: 'border-[#A84A2F]/45 bg-[#A84A2F]/10 text-[#8F3A22]',
  Protected: 'border-[#9A7B4F]/45 bg-[#9A7B4F]/12 text-[#765C36]',
}

function CraftCard({ entry, saved, onToggleSave, onOpen }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
        className="group flex h-full cursor-pointer flex-col justify-between border border-[#D8CEBD] bg-[#F5F0E6] p-6 text-left transition-colors hover:border-[#231F1A]/45 hover:bg-[#EFE9DC] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A84A2F]"
      >
        <div>
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F]">
              {entry.catalogId}
            </span>
            <div className="flex items-center gap-2.5">
              <span
                className={`font-mono-tech border px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] ${
                  STATUS_STYLES[entry.status] || STATUS_STYLES.Protected
                }`}
              >
                {entry.status}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleSave(entry.id)
                }}
                className={`transition-colors ${
                  saved ? 'text-[#A84A2F]' : 'text-[#6B6255] hover:text-[#231F1A]'
                }`}
                aria-label={saved ? `Remove ${entry.title} from saved items` : `Save ${entry.title}`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {entry.image ? (
            <div className="relative h-36 w-full overflow-hidden border border-[#D8CEBD] bg-[#ECE4D4]">
              <img
                src={entry.image}
                alt={entry.imageAlt || entry.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ) : (
            <CraftMotif motif={entry.motif} />
          )}

          <p className="font-mono-tech mt-5 text-[10px] uppercase tracking-[0.18em] text-[#6B6255]">
            {entry.category}
          </p>
          <h3 className="font-display mt-1.5 text-[24px] font-medium leading-[1.16] tracking-[-0.015em] text-[#231F1A]">
            {entry.title}
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#6B6255]">{entry.subtitle}</p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#D8CEBD] pt-4">
          <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[#6B6255]">
            <MapPin className="h-3 w-3 text-[#9A7B4F]" />
            {entry.district}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#231F1A] transition-colors group-hover:text-[#A84A2F]">
            Read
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
            className="absolute inset-0 bg-[#1D1A16]/70 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90svh] w-full max-w-2xl overflow-y-auto border border-[#D8CEBD] bg-[#F5F0E6] p-6 text-[#231F1A] sm:p-9"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D8CEBD] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                    {entry.catalogId}
                  </span>
                  <span
                    className={`font-mono-tech border px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] ${
                      STATUS_STYLES[entry.status] || STATUS_STYLES.Protected
                    }`}
                  >
                    {entry.status}
                  </span>
                </div>
                <h2
                  id="story-reader-title"
                  className="font-display mt-2 text-3xl font-medium tracking-[-0.015em] text-[#231F1A]"
                >
                  {entry.title}
                </h2>
                <p className="font-mono-tech mt-1.5 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-[#6B6255]">
                  <span>{entry.district}</span>
                  <span>·</span>
                  <span>{entry.coordinates}</span>
                  <span>·</span>
                  <span>{entry.era}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#D8CEBD] text-[#6B6255] transition-colors hover:border-[#231F1A] hover:text-[#231F1A]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              {entry.image ? (
                <div className="relative h-56 w-full overflow-hidden border border-[#D8CEBD] bg-[#ECE4D4] sm:h-64">
                  <img
                    src={entry.image}
                    alt={entry.imageAlt || entry.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <CraftMotif motif={entry.motif} />
              )}
            </div>

            <div className="mt-7">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                Historical Provenance
              </p>
              <p className="mt-2.5 text-[14.5px] leading-[1.72] text-[#231F1A]/85">
                {entry.history}
              </p>
            </div>

            <div className="mt-8">
              <p className="font-mono-tech mb-4 text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                Three-Stage Traditional Process
              </p>
              <div className="divide-y divide-[#D8CEBD] border-y border-[#D8CEBD]">
                {entry.steps.map((s) => (
                  <div key={s.step} className="flex gap-5 py-4">
                    <span className="font-mono-tech pt-0.5 text-[11px] text-[#A84A2F]">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#231F1A]">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#6B6255]">
                        {s.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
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
                Close Reader
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export default function CraftsSection({ savedIds, onToggleSave }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedEntry, setSelectedEntry] = useState(null)

  const filteredEntries = useMemo(() => {
    if (activeCategory === 'All') return CRAFTS_ARCHIVE
    return CRAFTS_ARCHIVE.filter((entry) => entry.filters.includes(activeCategory))
  }, [activeCategory])

  return (
    <section
      id="crafts"
      className="relative scroll-mt-20 bg-[#F5F0E6] px-5 py-20 text-[#231F1A] sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              Volume II / Living Crafts &amp; Folklore
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.35rem,4.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
              Hands, Looms &amp; <span className="italic text-[#A84A2F]">Oral Verse</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Filter six documented traditions by discipline. Open any entry to examine provenance,
            preservation status, and its three-stage making or ritual process.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap items-center gap-6 border-b border-[#D8CEBD]"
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
                  isActive ? 'text-[#231F1A]' : 'text-[#6B6255] hover:text-[#231F1A]'
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="crafts-filter-underline"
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
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredEntries.map((entry) => (
              <CraftCard
                key={entry.id}
                entry={entry}
                saved={savedIds.includes(entry.id)}
                onToggleSave={onToggleSave}
                onOpen={setSelectedEntry}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <StoryReaderModal
        entry={selectedEntry}
        saved={selectedEntry ? savedIds.includes(selectedEntry.id) : false}
        onToggleSave={onToggleSave}
        onClose={() => setSelectedEntry(null)}
      />
    </section>
  )
}
