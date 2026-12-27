import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Bookmark, MapPin } from 'lucide-react'
import { useRef, useState } from 'react'
import { CHRONICLES } from '../data/archiveData'
import { ChronicleMotif } from './HeritageMotifs'

function ChronicleCard({ item, index, total, progress, saved, onToggleSave }) {
  const [viewMode, setViewMode] = useState('context')

  const start = index / total
  const targetScale = 1 - (total - 1 - index) * 0.036
  const scale = useTransform(progress, [start, 1], [1, targetScale])
  const contentOpacity = useTransform(
    progress,
    [start, Math.min(1, start + 0.3)],
    [1, index < total - 1 ? 0.42 : 1],
  )

  return (
    <div
      className="sticky"
      style={{
        top: `${96 + index * 20}px`,
        marginBottom: index < total - 1 ? '18vh' : '0px',
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="relative border border-[#D8CEBD]/25 bg-[#1D1A16] p-6 sm:p-9 lg:p-11"
      >
        <motion.div
          style={{ opacity: contentOpacity }}
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.9fr)] lg:gap-12"
        >
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8CEBD]/20 pb-4">
              <div className="flex items-center gap-3.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A84A2F]">
                  {item.number} / {item.catalogId}
                </span>
                <span className="h-3 w-px bg-[#D8CEBD]/25" aria-hidden="true" />
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#D8CEBD]/70">
                  {item.era}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleSave(item.id)}
                className={`font-mono-tech inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.16em] transition-colors ${
                  saved ? 'text-[#A84A2F]' : 'text-[#D8CEBD]/70 hover:text-[#F5F0E6]'
                }`}
                aria-label={saved ? `Remove ${item.title} from saved items` : `Save ${item.title}`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            <h3 className="font-display mt-6 text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#F5F0E6]">
              {item.title}
            </h3>
            <p className="font-serif-editorial mt-2 text-xl italic text-[#D4B88E]">
              {item.subtitle}
            </p>

            <div className="mt-7 flex items-center gap-6 border-b border-[#D8CEBD]/20">
              <button
                type="button"
                onClick={() => setViewMode('context')}
                className={`relative pb-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  viewMode === 'context' ? 'text-[#F5F0E6]' : 'text-[#D8CEBD]/55 hover:text-[#F5F0E6]'
                }`}
              >
                Historic Context
                {viewMode === 'context' && (
                  <motion.span
                    layoutId={`chronicle-view-${item.id}`}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                  />
                )}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('preservation')}
                className={`relative pb-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  viewMode === 'preservation'
                    ? 'text-[#F5F0E6]'
                    : 'text-[#D8CEBD]/55 hover:text-[#F5F0E6]'
                }`}
              >
                Preservation Notes
                {viewMode === 'preservation' && (
                  <motion.span
                    layoutId={`chronicle-view-${item.id}`}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                  />
                )}
              </button>
            </div>

            <div className="mt-5 min-h-[112px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={viewMode}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="text-[14.5px] leading-[1.72] text-[#F5F0E6]/78"
                >
                  {viewMode === 'context' ? item.historicContext : item.preservationNotes}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {item.facts.map((fact) => (
                <span
                  key={fact}
                  className="font-mono-tech border border-[#D8CEBD]/25 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#D8CEBD]/80"
                >
                  {fact}
                </span>
              ))}
            </div>
          </div>

          <figure className="group/plate flex flex-col">
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#D8CEBD]/25 bg-[#15120F]">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.imageAlt || item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/plate:scale-105"
                />
              ) : (
                <ChronicleMotif motif={item.motif} />
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16] via-[#1D1A16]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#F5F0E6]/90">
                  <MapPin className="h-3 w-3 text-[#A84A2F]" />
                  {item.district}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#D4B88E]">
                  Plate {item.number}
                </span>
              </div>
            </div>
            <figcaption className="font-mono-tech mt-3 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#D8CEBD]/65">
              <span>{item.coordinates}</span>
              <span>
                {item.metricLabel}: {item.metricValue}
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </motion.article>
    </div>
  )
}

export default function ChroniclesSection({ savedIds, onToggleSave }) {
  const deckRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      id="chronicles"
      className="relative scroll-mt-20 bg-[#1D1A16] px-5 py-20 text-[#F5F0E6] sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#D8CEBD]/20 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#D4B88E]">
              Volume I / Heritage Chronicles
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.35rem,4.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#F5F0E6]">
              Chronicles in <span className="italic text-[#D4B88E]">Stone &amp; Timber</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#D8CEBD]/75">
            Four defining architectural and ceremonial chapters arranged as stacked archival
            plates. Compare historic context against ongoing conservation records.
          </p>
        </div>

        <div ref={deckRef} className="relative pb-6">
          {CHRONICLES.map((item, index) => (
            <ChronicleCard
              key={item.id}
              item={item}
              index={index}
              total={CHRONICLES.length}
              progress={scrollYProgress}
              saved={savedIds.includes(item.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
