import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Bookmark, MapPin, ShieldCheck, ScrollText } from 'lucide-react'
import { useRef, useState } from 'react'
import { CHRONICLES } from '../data/archiveData'
import { ChronicleMotif } from './HeritageMotifs'

function ChronicleCard({ item, index, total, progress, saved, onToggleSave }) {
  const cardRef = useRef(null)
  const [viewMode, setViewMode] = useState('context')

  const start = index / total
  const targetScale = 1 - (total - 1 - index) * 0.042
  const scale = useTransform(progress, [start, 1], [1, targetScale])
  const veilOpacity = useTransform(progress, [start, 1], [0, (total - 1 - index) * 0.16])
  const contentOpacity = useTransform(
    progress,
    [start, Math.min(1, start + 0.3)],
    [1, index < total - 1 ? 0.45 : 1],
  )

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
    <div
      className="sticky"
      style={{
        top: `${94 + index * 22}px`,
        marginBottom: index < total - 1 ? '18vh' : '0px',
        zIndex: index + 1,
      }}
    >
      <motion.article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          scale,
          transformOrigin: 'top center',
          backgroundColor: 'rgba(13, 13, 17, 0.88)',
          backdropFilter: 'blur(26px) saturate(150%)',
          WebkitBackdropFilter: 'blur(26px) saturate(150%)',
          '--mx': '50%',
          '--my': '50%',
          '--spot': '0',
        }}
        className="smoked-glass relative overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
      >
        <div
          className="spotlight-border-layer pointer-events-none absolute inset-0 rounded-[28px] transition-opacity duration-300"
          style={{
            opacity: 'var(--spot)',
            background:
              'radial-gradient(380px circle at var(--mx) var(--my), rgba(255,77,0,0.88), rgba(212,161,90,0.4) 36%, transparent 68%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-[28px] transition-opacity duration-300"
          style={{
            opacity: 'var(--spot)',
            background:
              'radial-gradient(460px circle at var(--mx) var(--my), rgba(255,77,0,0.12), rgba(212,161,90,0.04) 40%, transparent 72%)',
          }}
          aria-hidden="true"
        />
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[28px] bg-[#0A0A0B]"
          style={{ opacity: veilOpacity }}
          aria-hidden="true"
        />

        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.88fr)] lg:gap-10"
        >
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#FF4D00]/45 bg-[#FF4D00]/14 text-[11px] font-medium text-[#FF8C42]">
                  {item.number}
                </span>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#D4A15A]">
                    {item.catalogId}
                  </p>
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#8A8A93]">
                    {item.era} · {item.district}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleSave(item.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition ${
                  saved
                    ? 'border-[#FF4D00]/65 bg-[#FF4D00]/20 text-[#FF8C42] shadow-[0_0_18px_rgba(255,77,0,0.24)]'
                    : 'border-white/[0.1] bg-white/[0.03] text-[#8A8A93] hover:border-[#D4A15A]/50 hover:text-[#F4F4F5]'
                }`}
                aria-label={saved ? `Remove ${item.title} from saved items` : `Save ${item.title}`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            <h3 className="font-display mt-6 text-[clamp(1.7rem,3vw,2.55rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F4F5]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-[#D4A15A]/90 sm:text-[15px]">{item.subtitle}</p>

            <div className="mt-6 inline-flex w-fit items-center gap-1 rounded-full border border-white/[0.09] bg-[#0A0A0B]/60 p-1">
              <button
                type="button"
                onClick={() => setViewMode('context')}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                  viewMode === 'context' ? 'text-[#F4F4F5]' : 'text-[#8A8A93] hover:text-[#F4F4F5]'
                }`}
              >
                {viewMode === 'context' && (
                  <motion.span
                    layoutId={`chronicle-view-${item.id}`}
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#FF4D00]/40 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                  />
                )}
                <ScrollText className="h-3 w-3 text-[#D4A15A]" />
                <span>Historic Context</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('preservation')}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                  viewMode === 'preservation'
                    ? 'text-[#F4F4F5]'
                    : 'text-[#8A8A93] hover:text-[#F4F4F5]'
                }`}
              >
                {viewMode === 'preservation' && (
                  <motion.span
                    layoutId={`chronicle-view-${item.id}`}
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#D4A15A]/45 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                  />
                )}
                <ShieldCheck className="h-3 w-3 text-[#FF8C42]" />
                <span>Preservation Notes</span>
              </button>
            </div>

            <div className="mt-4 min-h-[106px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={viewMode}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="text-[14.5px] leading-relaxed text-[#F4F4F5]/78"
                >
                  {viewMode === 'context' ? item.historicContext : item.preservationNotes}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {item.facts.map((fact) => (
                <span
                  key={fact}
                  className="font-mono-tech rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 text-[10px] tracking-[0.14em] text-[#D4A15A]"
                >
                  {fact}
                </span>
              ))}
            </div>
          </div>

          <div className="group/plate relative overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0B0B0E]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.imageAlt || item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/plate:scale-105"
                />
              ) : (
                <ChronicleMotif motif={item.motif} />
              )}

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/40 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute left-4 right-4 top-3.5 flex items-center justify-between gap-2">
                <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#0A0A0B]/65 px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#F4F4F5] backdrop-blur-md">
                  <MapPin className="h-3 w-3 text-[#FF4D00]" />
                  {item.district}
                </span>
                <span className="font-mono-tech rounded-full border border-[#D4A15A]/35 bg-[#0A0A0B]/65 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#D4A15A] backdrop-blur-md">
                  PLATE {item.number}
                </span>
              </div>

              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                <div>
                  <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-[#D4A15A]">
                    {item.coordinates}
                  </p>
                  <p className="font-display mt-0.5 text-sm font-semibold text-[#F4F4F5]">
                    {item.metricLabel}
                  </p>
                </div>
                <span className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#F4F4F5]">
                  {item.metricValue}
                </span>
              </div>
            </div>
          </div>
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
      className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ x: [-24, 32, -24], y: [-18, 24, -18] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 top-[14%] h-[440px] w-[440px] rounded-full blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(255,77,0,0.18) 0%, rgba(212,161,90,0.06) 48%, transparent 72%)',
          }}
        />
        <motion.div
          animate={{ x: [28, -26, 28], y: [18, -28, 18] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 top-[48%] h-[480px] w-[480px] rounded-full blur-[140px]"
          style={{
            background: 'radial-gradient(circle, rgba(212,161,90,0.17) 0%, rgba(255,77,0,0.08) 46%, transparent 72%)',
          }}
        />
        <motion.div
          animate={{ x: [-16, 20, -16], y: [10, -22, 10] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[8%] left-[26%] h-[380px] w-[380px] rounded-full blur-[125px]"
          style={{
            background: 'radial-gradient(circle, rgba(255,77,0,0.14) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#D4A15A]">
              Heritage Chronicles · 04 Stacked Dossiers
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F4F4F5]">
              Chronicles in Stone &amp; Flame
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#8A8A93]">
            Scroll through four pivotal chapters of island civilization. Toggle each dossier to
            compare historical records against active conservation efforts.
          </p>
        </motion.div>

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
