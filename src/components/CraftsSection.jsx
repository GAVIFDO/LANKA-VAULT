import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Bookmark, MapPin, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CRAFTS_ARCHIVE, CRAFT_CATEGORIES } from '../data/archiveData'
import { CraftMotif } from './HeritageMotifs'

const STATUS_STYLES = {
  Thriving: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300',
  Endangered: 'border-[#FF4D00]/45 bg-[#FF4D00]/14 text-[#FF8C42]',
  Protected: 'border-[#D4A15A]/45 bg-[#D4A15A]/12 text-[#D4A15A]',
}

function CraftSpotlightCard({ entry, saved, onToggleSave, onOpen }) {
  const cardRef = useRef(null)

  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    el.style.setProperty('--spot', '1')
  }

  const handlePointerLeave = () => {
    const el = cardRef.current
    if (el) {
      el.style.setProperty('--spot', '0')
    }
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 12 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <article
        ref={cardRef}
        role="button"
        tabIndex={0}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={() => onOpen(entry)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onOpen(entry)
          }
        }}
        style={{
          '--mx': '50%',
          '--my': '50%',
          '--spot': '0',
        }}
        className="smoked-glass group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-5 text-left transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF4D00]/70"
      >
        <div
          className="spotlight-border-layer pointer-events-none absolute inset-0 rounded-[24px] transition-opacity duration-300"
          style={{
            opacity: 'var(--spot)',
            background:
              'radial-gradient(280px circle at var(--mx) var(--my), rgba(255,77,0,0.9), rgba(212,161,90,0.4) 38%, transparent 68%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-[24px] transition-opacity duration-300"
          style={{
            opacity: 'var(--spot)',
            background:
              'radial-gradient(320px circle at var(--mx) var(--my), rgba(255,77,0,0.11), rgba(212,161,90,0.03) 40%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#D4A15A]">
              {entry.catalogId}
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`font-mono-tech rounded-full border px-2.5 py-0.5 text-[9.5px] uppercase tracking-[0.14em] ${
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
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition ${
                  saved
                    ? 'border-[#FF4D00]/65 bg-[#FF4D00]/20 text-[#FF8C42]'
                    : 'border-white/[0.1] bg-white/[0.03] text-[#8A8A93] hover:border-[#D4A15A]/50 hover:text-[#F4F4F5]'
                }`}
                aria-label={saved ? `Remove ${entry.title} from saved items` : `Save ${entry.title}`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {entry.image ? (
            <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E]">
              <img
                src={entry.image}
                alt={entry.imageAlt || entry.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/40 to-transparent"
                aria-hidden="true"
              />
              <span className="font-mono-tech absolute bottom-2.5 left-3 text-[9.5px] uppercase tracking-[0.2em] text-[#D4A15A]">
                {entry.era}
              </span>
            </div>
          ) : (
            <CraftMotif motif={entry.motif} />
          )}

          <p className="font-mono-tech mt-4 text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
            {entry.category}
          </p>
          <h3 className="font-display mt-1.5 text-xl font-semibold leading-snug tracking-[-0.02em] text-[#F4F4F5]">
            {entry.title}
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#8A8A93]">{entry.subtitle}</p>
        </div>

        <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] text-[#D4A15A]/90">
            <MapPin className="h-3 w-3 text-[#FF4D00]" />
            {entry.district}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F4F4F5] transition-colors group-hover:text-[#FF4D00]">
            Read Story
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
            className="absolute inset-0 bg-black/78 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="smoked-glass-elevated relative z-10 max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[28px] p-5 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#D4A15A]">
                    {entry.catalogId}
                  </span>
                  <span
                    className={`font-mono-tech rounded-full border px-2.5 py-0.5 text-[9.5px] uppercase tracking-[0.16em] ${
                      STATUS_STYLES[entry.status] || STATUS_STYLES.Protected
                    }`}
                  >
                    {entry.status}
                  </span>
                </div>
                <h2
                  id="story-reader-title"
                  className="font-display mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-3xl"
                >
                  {entry.title}
                </h2>
                <p className="font-mono-tech mt-1.5 flex flex-wrap items-center gap-2 text-[10.5px] text-[#8A8A93]">
                  <span className="inline-flex items-center gap-1 text-[#D4A15A]/90">
                    <MapPin className="h-3 w-3 text-[#FF4D00]" />
                    {entry.district}
                  </span>
                  <span className="text-white/20">·</span>
                  <span>{entry.coordinates}</span>
                  <span className="text-white/20">·</span>
                  <span>{entry.era}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="smoked-glass inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#8A8A93] transition hover:text-[#F4F4F5]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              {entry.image ? (
                <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E] sm:h-60">
                  <img
                    src={entry.image}
                    alt={entry.imageAlt || entry.title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/40 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="font-mono-tech absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] tracking-[0.18em]">
                    <span className="text-[#D4A15A]">{entry.coordinates}</span>
                    <span className="text-[#F4F4F5]/90">{entry.era}</span>
                  </div>
                </div>
              ) : (
                <CraftMotif motif={entry.motif} />
              )}
            </div>

            <div className="mt-6">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#D4A15A]">
                Historical Provenance
              </p>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#F4F4F5]/82">
                {entry.history}
              </p>
            </div>

            <div className="mt-7">
              <p className="font-mono-tech mb-4 text-[10px] uppercase tracking-[0.24em] text-[#D4A15A]">
                3-Step Traditional Process
              </p>
              <div className="relative space-y-4">
                <span
                  className="absolute bottom-4 left-[15px] top-4 w-px bg-gradient-to-b from-[#FF4D00]/60 via-[#D4A15A]/35 to-transparent"
                  aria-hidden="true"
                />
                {entry.steps.map((s) => (
                  <div
                    key={s.step}
                    className="relative flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4"
                  >
                    <span className="font-mono-tech relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4A15A]/45 bg-[#0A0A0B] text-[10px] font-medium text-[#D4A15A]">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#F4F4F5]">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#8A8A93]">
                        {s.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={() => onToggleSave(entry.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                  saved
                    ? 'border-[#FF4D00]/70 bg-[#FF4D00]/22 text-[#FF8C42]'
                    : 'border-white/[0.12] bg-white/[0.04] text-[#F4F4F5] hover:border-[#D4A15A]/60'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? 'Saved to Vault' : 'Bookmark Story'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-4 py-2 text-xs font-medium text-[#8A8A93] transition hover:text-[#F4F4F5]"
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
      className="relative z-10 scroll-mt-24 px-4 pb-28 pt-12 sm:px-6 sm:pt-20 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ x: [22, -30, 22], y: [-14, 24, -14] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[4%] top-[16%] h-[420px] w-[420px] rounded-full blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(255,77,0,0.16) 0%, rgba(212,161,90,0.06) 46%, transparent 72%)',
          }}
        />
        <motion.div
          animate={{ x: [-26, 26, -26], y: [20, -18, 20] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[10%] left-[2%] h-[460px] w-[460px] rounded-full blur-[140px]"
          style={{
            background: 'radial-gradient(circle, rgba(212,161,90,0.15) 0%, rgba(255,77,0,0.07) 48%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#D4A15A]">
              Living Crafts &amp; Folklore · 06 Field Entries
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F4F4F5]">
              Hands, Looms &amp; Oral Verse
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#8A8A93]">
            Filter by discipline and open any catalog entry to explore its provenance, preservation
            status, and three-stage traditional process.
          </p>
        </motion.div>

        <div
          className="mt-10 flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-1.5 backdrop-blur-xl sm:w-fit sm:rounded-full"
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
                className={`relative rounded-full px-4 py-2 text-[12px] font-medium tracking-wide transition-colors ${
                  isActive ? 'text-[#F4F4F5]' : 'text-[#8A8A93] hover:text-[#F4F4F5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="crafts-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#FF4D00]/45 bg-[#FF4D00]/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_0_20px_rgba(255,77,0,0.2)]"
                  />
                )}
                {category}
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
              <CraftSpotlightCard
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
