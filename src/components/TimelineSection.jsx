import { AnimatePresence, motion } from 'framer-motion'
import { Compass, Flame, Landmark, MapPin, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import { REGION_DATA, REGION_KEYS, TIMELINE_ERAS } from '../data/archiveData'

export default function TimelineSection() {
  const [activeEraId, setActiveEraId] = useState(TIMELINE_ERAS[0].id)
  const [activeRegion, setActiveRegion] = useState(REGION_KEYS[0])
  const cardRef = useRef(null)

  const activeEra = TIMELINE_ERAS.find((e) => e.id === activeEraId) || TIMELINE_ERAS[0]
  const regionInfo = REGION_DATA[activeRegion]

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
    if (el) el.style.setProperty('--spot', '0')
  }

  return (
    <section
      id="timeline"
      className="relative z-10 scroll-mt-24 px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ x: [-20, 26, -20], y: [-12, 22, -12] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 top-[22%] h-[420px] w-[420px] rounded-full blur-[135px]"
          style={{
            background:
              'radial-gradient(circle, rgba(212,161,90,0.16) 0%, rgba(255,77,0,0.06) 46%, transparent 72%)',
          }}
        />
        <motion.div
          animate={{ x: [20, -24, 20], y: [14, -20, 14] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 bottom-[18%] h-[460px] w-[460px] rounded-full blur-[140px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,77,0,0.15) 0%, rgba(212,161,90,0.05) 48%, transparent 72%)',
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
              Chronological Index · 05 Eras
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F4F4F5]">
              Interactive Heritage Timeline
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#8A8A93]">
            Step across 2,400 years of island history, then filter living monuments and annual
            rituals by cultural region.
          </p>
        </motion.div>

        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute left-0 right-0 top-[23px] hidden h-px bg-gradient-to-r from-transparent via-white/[0.16] to-transparent md:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-[#FF4D00]/40 via-white/[0.14] to-transparent md:hidden"
            aria-hidden="true"
          />

          <div
            className="grid grid-cols-1 gap-3 md:grid-cols-5 md:gap-4"
            role="tablist"
            aria-label="Heritage timeline eras"
          >
            {TIMELINE_ERAS.map((era) => {
              const isActive = era.id === activeEraId
              return (
                <button
                  key={era.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveEraId(era.id)}
                  className={`group relative flex items-center gap-4 rounded-2xl border p-3.5 text-left transition md:flex-col md:items-start md:gap-3 md:border-transparent md:bg-transparent md:p-2 ${
                    isActive
                      ? 'border-[#FF4D00]/45 bg-white/[0.04] md:bg-transparent'
                      : 'border-white/[0.07] bg-white/[0.015] hover:border-white/[0.16] md:bg-transparent'
                  }`}
                >
                  <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.15] bg-[#0A0A0B] md:ml-1">
                    {isActive && (
                      <motion.span
                        layoutId="timeline-era-active"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full border border-[#FF4D00] bg-[#FF4D00]/20 shadow-[0_0_18px_rgba(255,77,0,0.55)]"
                      />
                    )}
                    <span
                      className={`font-mono-tech relative z-10 text-[10px] font-medium ${
                        isActive ? 'text-[#FF8C42]' : 'text-[#8A8A93] group-hover:text-[#F4F4F5]'
                      }`}
                    >
                      {era.index}
                    </span>
                  </div>

                  <div>
                    <p
                      className={`font-display text-sm font-semibold leading-snug transition-colors ${
                        isActive ? 'text-[#F4F4F5]' : 'text-[#8A8A93] group-hover:text-[#F4F4F5]'
                      }`}
                    >
                      {era.label}
                    </p>
                    <p className="font-mono-tech mt-0.5 text-[10px] tracking-[0.1em] text-[#D4A15A]/80">
                      {era.shortSpan}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <article
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ '--mx': '50%', '--my': '50%', '--spot': '0' }}
          className="smoked-glass relative mt-8 overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
        >
          <div
            className="spotlight-border-layer pointer-events-none absolute inset-0 rounded-[28px] transition-opacity duration-300"
            style={{
              opacity: 'var(--spot)',
              background:
                'radial-gradient(380px circle at var(--mx) var(--my), rgba(255,77,0,0.85), rgba(212,161,90,0.38) 38%, transparent 68%)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-[28px] transition-opacity duration-300"
            style={{
              opacity: 'var(--spot)',
              background:
                'radial-gradient(460px circle at var(--mx) var(--my), rgba(255,77,0,0.11), rgba(212,161,90,0.03) 40%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeEra.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.28fr)_minmax(0,0.82fr)] lg:gap-10"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-tech rounded-full border border-[#FF4D00]/45 bg-[#FF4D00]/14 px-3 py-1 text-[10px] tracking-[0.2em] text-[#FF8C42]">
                    {activeEra.catalogId}
                  </span>
                  <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#D4A15A]">
                    {activeEra.span}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-[clamp(1.75rem,3vw,2.55rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F4F5]">
                  {activeEra.label}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#F4F4F5]/78">
                  {activeEra.summary}
                </p>

                <div className="mt-7">
                  <p className="font-mono-tech mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#D4A15A]">
                    <Sparkles className="h-3.5 w-3.5 text-[#FF4D00]" />
                    Cultural Breakthroughs
                  </p>
                  <ul className="space-y-2.5">
                    {activeEra.breakthroughs.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[13.5px] leading-relaxed text-[#8A8A93]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4D00] shadow-[0_0_8px_rgba(255,77,0,0.8)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-[22px] border border-white/[0.09] bg-[#0B0B0E]/82 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                    <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
                      <Compass className="h-3.5 w-3.5 text-[#FF4D00]" />
                      Coordinates Card
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#D4A15A]">
                      {activeEra.capital}
                    </span>
                  </div>

                  <div className="relative my-4 overflow-hidden rounded-xl border border-white/[0.06] bg-[#0A0A0B] p-4">
                    <svg
                      viewBox="0 0 280 96"
                      className="h-24 w-full"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="140" cy="48" r="38" stroke="rgba(212,161,90,0.2)" strokeDasharray="3 5" />
                      <circle cx="140" cy="48" r="24" stroke="rgba(255,77,0,0.34)" />
                      <line x1="20" y1="48" x2="260" y2="48" stroke="rgba(255,255,255,0.09)" />
                      <line x1="140" y1="8" x2="140" y2="88" stroke="rgba(255,255,255,0.09)" />
                      <circle cx="140" cy="48" r="4" fill="#FF4D00" />
                      <circle cx="140" cy="48" r="9" stroke="#FFD08A" strokeOpacity="0.6" />
                    </svg>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10.5px] text-[#D4A15A]">
                        {activeEra.coordinates}
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8A8A93]">
                        {activeEra.region}
                      </span>
                    </div>
                  </div>

                  <p className="font-mono-tech mb-2.5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#8A8A93]">
                    <Landmark className="h-3 w-3 text-[#D4A15A]" />
                    Signature Monuments
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeEra.monuments.map((site) => (
                      <span
                        key={site}
                        className="font-mono-tech rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 text-[10px] tracking-[0.06em] text-[#F4F4F5]/85"
                      >
                        {site}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </article>

        <div className="mt-14">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#D4A15A]">
                Regional Atlas Filter
              </p>
              <h3 className="font-display mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                Preserved Sites &amp; Festivals by Province
              </h3>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-1.5 backdrop-blur-xl sm:rounded-full"
              role="tablist"
              aria-label="Filter heritage sites by Sri Lankan region"
            >
              {REGION_KEYS.map((region) => {
                const isActive = activeRegion === region
                return (
                  <button
                    key={region}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRegion(region)}
                    className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                      isActive ? 'text-[#F4F4F5]' : 'text-[#8A8A93] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="region-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full border border-[#D4A15A]/50 bg-[#D4A15A]/[0.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                      />
                    )}
                    {region}
                  </button>
                )
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegion}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="smoked-glass mt-6 grid grid-cols-1 gap-6 rounded-[24px] p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]"
            >
              <div>
                <p className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#D4A15A]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF4D00]" />
                  {activeRegion}
                </p>
                <p className="font-mono-tech mt-1 text-[10.5px] text-[#8A8A93]">
                  {regionInfo.terrain} · {regionInfo.coordinates}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#F4F4F5]/78">
                  {regionInfo.summary}
                </p>
              </div>

              <div className="border-t border-white/[0.08] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <p className="font-mono-tech mb-3 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
                  <Landmark className="h-3.5 w-3.5 text-[#D4A15A]" />
                  Key Preserved Sites
                </p>
                <ul className="space-y-2">
                  {regionInfo.sites.map((site) => (
                    <li
                      key={site}
                      className="flex items-center gap-2.5 text-[13.5px] text-[#F4F4F5]/88"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#D4A15A]" aria-hidden="true" />
                      {site}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/[0.08] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <p className="font-mono-tech mb-3 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
                  <Flame className="h-3.5 w-3.5 text-[#FF4D00]" />
                  Living Festivals &amp; Rituals
                </p>
                <ul className="space-y-2">
                  {regionInfo.festivals.map((fest) => (
                    <li
                      key={fest}
                      className="flex items-center gap-2.5 text-[13.5px] text-[#F4F4F5]/88"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#FF4D00]" aria-hidden="true" />
                      {fest}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
