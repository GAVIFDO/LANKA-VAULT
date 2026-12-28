import { AnimatePresence, motion } from 'framer-motion'
import { Bookmark } from 'lucide-react'
import { useState } from 'react'
import { CHRONICLES } from '../data/archiveData'
import { ChronicleMotif } from './HeritageMotifs'

function ChronicleChapter({ item, index, saved, onToggleSave }) {
  const [viewMode, setViewMode] = useState('context')
  const imageFirst = index % 2 === 0

  return (
    <motion.article
      id={item.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-20 border-t border-[#D8CEBD] py-14 lg:py-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <figure
          className={`group lg:col-span-7 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D8CEBD] bg-[#ECE4D4]">
            {item.image ? (
              <img
                src={item.image}
                alt={item.imageAlt || item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <ChronicleMotif motif={item.motif} />
            )}
          </div>
          <figcaption className="font-mono-tech mt-3 flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.18em] text-[#6B6255]">
            <span>
              Fig. {item.number} · {item.district.toUpperCase()}
            </span>
            <span className="text-[#9A7B4F]">
              {item.metricLabel}: {item.metricValue}
            </span>
          </figcaption>
        </figure>

        <div
          className={`flex flex-col lg:col-span-5 ${imageFirst ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'}`}
        >
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              Chapter {item.number} · {item.catalogId}
            </span>
            <button
              type="button"
              onClick={() => onToggleSave(item.id)}
              className={`inline-flex h-8 w-8 items-center justify-center border transition-colors ${
                saved
                  ? 'border-[#A84A2F] bg-[#A84A2F]/10 text-[#A84A2F]'
                  : 'border-[#D8CEBD] text-[#6B6255] hover:border-[#231F1A] hover:text-[#231F1A]'
              }`}
              aria-label={saved ? `Remove ${item.title} from saved items` : `Save ${item.title}`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>

          <h3 className="font-display mt-5 text-[clamp(2.15rem,3.6vw,3.15rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
            {item.title}
          </h3>
          <p className="font-serif-editorial mt-2 text-xl italic text-[#9A7B4F]">
            {item.subtitle}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-[#D8CEBD] py-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <div>
              <dt className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-[#6B6255]">
                Year
              </dt>
              <dd className="font-mono-tech mt-0.5 text-[11px] text-[#231F1A]">{item.era}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-[#6B6255]">
                Region
              </dt>
              <dd className="font-mono-tech mt-0.5 text-[11px] text-[#231F1A]">{item.district}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-[#6B6255]">
                Coordinates
              </dt>
              <dd className="font-mono-tech mt-0.5 text-[11px] text-[#9A7B4F]">
                {item.coordinates}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex items-center gap-6 border-b border-[#D8CEBD]">
            <button
              type="button"
              onClick={() => setViewMode('context')}
              className={`relative pb-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                viewMode === 'context' ? 'text-[#231F1A]' : 'text-[#6B6255] hover:text-[#231F1A]'
              }`}
            >
              Historic Context
              {viewMode === 'context' && (
                <motion.span
                  layoutId={`chronicle-tab-${item.id}`}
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
                  ? 'text-[#231F1A]'
                  : 'text-[#6B6255] hover:text-[#231F1A]'
              }`}
            >
              Preservation Notes
              {viewMode === 'preservation' && (
                <motion.span
                  layoutId={`chronicle-tab-${item.id}`}
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                />
              )}
            </button>
          </div>

          <div className="mt-5 min-h-[116px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={viewMode}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="text-[14.5px] leading-[1.74] text-[#6B6255]"
              >
                {viewMode === 'context' ? item.historicContext : item.preservationNotes}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function ChroniclesSection({ savedIds, onToggleSave }) {
  return (
    <section
      id="chronicles"
      className="scroll-mt-20 bg-[#F5F0E6] px-5 pb-12 pt-8 text-[#231F1A] sm:px-8 lg:px-12 lg:pb-20"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              Volume I / Heritage Chronicles
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,3.7rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
              Chronicles in <span className="italic text-[#A84A2F]">Stone &amp; Timber</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Four architectural and ceremonial chapters arranged as alternating editorial spreads.
            Switch each chapter to compare historical provenance with active conservation notes.
          </p>
        </div>

        <div className="mt-10 border-b border-[#D8CEBD]">
          {CHRONICLES.map((item, index) => (
            <ChronicleChapter
              key={item.id}
              item={item}
              index={index}
              saved={savedIds.includes(item.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
