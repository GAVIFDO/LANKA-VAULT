import { AnimatePresence, motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useState } from 'react'
import { REGION_DATA, REGION_KEYS, TIMELINE_ERAS } from '../data/archiveData'

export default function TimelineSection() {
  const [activeEraId, setActiveEraId] = useState(TIMELINE_ERAS[0].id)
  const [activeRegion, setActiveRegion] = useState(REGION_KEYS[0])

  const activeEra = TIMELINE_ERAS.find((e) => e.id === activeEraId) || TIMELINE_ERAS[0]
  const regionInfo = REGION_DATA[activeRegion]

  return (
    <section
      id="timeline"
      className="relative scroll-mt-20 border-t border-[#D8CEBD] bg-[#ECE4D4] px-5 py-20 text-[#231F1A] sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              Volume III / Chronology &amp; Geography
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.35rem,4.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
              Heritage <span className="italic text-[#A84A2F]">Timeline</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Five eras spanning 377 BCE to the present, accompanied by a regional atlas of preserved
            monuments and living festivals.
          </p>
        </div>

        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute left-0 right-0 top-[15px] hidden h-px bg-[#C9BBA4] md:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-4 left-[15px] top-4 w-px bg-[#C9BBA4] md:hidden"
            aria-hidden="true"
          />

          <div
            className="grid grid-cols-1 gap-4 md:grid-cols-5"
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
                  className="group relative flex items-start gap-4 text-left md:flex-col md:gap-3"
                >
                  <span
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center border font-mono-tech text-[10px] transition-colors ${
                      isActive
                        ? 'border-[#A84A2F] bg-[#A84A2F] text-[#F5F0E6]'
                        : 'border-[#C9BBA4] bg-[#ECE4D4] text-[#6B6255] group-hover:border-[#231F1A] group-hover:text-[#231F1A]'
                    }`}
                  >
                    {era.index}
                  </span>
                  <div>
                    <p
                      className={`font-display text-xl font-medium leading-snug transition-colors ${
                        isActive ? 'text-[#231F1A]' : 'text-[#6B6255] group-hover:text-[#231F1A]'
                      }`}
                    >
                      {era.label}
                    </p>
                    <p className="font-mono-tech mt-0.5 text-[10px] uppercase tracking-[0.12em] text-[#9A7B4F]">
                      {era.shortSpan}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <article className="mt-10 border border-[#D8CEBD] bg-[#F5F0E6] p-6 sm:p-9 lg:p-11">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEra.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[10.5px] uppercase tracking-[0.18em]">
                  <span className="text-[#A84A2F]">{activeEra.catalogId}</span>
                  <span className="text-[#C9BBA4]">/</span>
                  <span className="text-[#9A7B4F]">{activeEra.span}</span>
                </div>

                <h3 className="font-display mt-4 text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#231F1A]">
                  {activeEra.label}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.72] text-[#6B6255]">
                  {activeEra.summary}
                </p>

                <div className="mt-8 border-t border-[#D8CEBD] pt-6">
                  <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                    Cultural Breakthroughs
                  </p>
                  <ul className="space-y-2.5">
                    {activeEra.breakthroughs.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[14px] leading-relaxed text-[#231F1A]/85"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#A84A2F]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col justify-between border border-[#D8CEBD] bg-[#ECE4D4]/55 p-6">
                <div>
                  <div className="flex items-center justify-between border-b border-[#D8CEBD] pb-3 font-mono-tech text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#6B6255]">Coordinates</span>
                    <span className="text-[#231F1A]">{activeEra.capital}</span>
                  </div>

                  <div className="my-5 border border-[#D8CEBD] bg-[#F5F0E6] p-4">
                    <svg viewBox="0 0 280 96" className="h-24 w-full" fill="none" aria-hidden="true">
                      <circle cx="140" cy="48" r="38" stroke="#D8CEBD" strokeDasharray="3 5" />
                      <circle cx="140" cy="48" r="22" stroke="#9A7B4F" strokeOpacity="0.5" />
                      <line x1="20" y1="48" x2="260" y2="48" stroke="#D8CEBD" />
                      <line x1="140" y1="8" x2="140" y2="88" stroke="#D8CEBD" />
                      <circle cx="140" cy="48" r="3.5" fill="#A84A2F" />
                    </svg>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.12em]">
                      <span className="text-[#9A7B4F]">{activeEra.coordinates}</span>
                      <span className="text-[#6B6255]">{activeEra.region}</span>
                    </div>
                  </div>

                  <p className="font-mono-tech mb-2.5 text-[10px] uppercase tracking-[0.2em] text-[#6B6255]">
                    Signature Monuments
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeEra.monuments.map((site) => (
                      <span
                        key={site}
                        className="font-mono-tech border border-[#D8CEBD] bg-[#F5F0E6] px-2.5 py-1 text-[10px] uppercase tracking-[0.08em] text-[#231F1A]"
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

        <div className="mt-16">
          <div className="flex flex-col justify-between gap-5 border-b border-[#D8CEBD] pb-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                Regional Atlas
              </p>
              <h3 className="font-display mt-1 text-3xl font-normal text-[#231F1A]">
                Sites &amp; Festivals by Province
              </h3>
            </div>

            <div
              className="flex flex-wrap items-center gap-6"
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
                    className={`relative pb-1 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                      isActive ? 'text-[#231F1A]' : 'text-[#6B6255] hover:text-[#231F1A]'
                    }`}
                  >
                    {region}
                    {isActive && (
                      <motion.span
                        layoutId="region-filter-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute bottom-[-17px] left-0 right-0 hidden h-[1.5px] bg-[#A84A2F] md:block"
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegion}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 divide-y divide-[#D8CEBD] border-b border-[#D8CEBD] bg-[#F5F0E6] md:grid-cols-3 md:divide-x md:divide-y-0"
            >
              <div className="p-6 sm:p-8">
                <p className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#A84A2F]">
                  <MapPin className="h-3 w-3" />
                  {activeRegion}
                </p>
                <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-[0.12em] text-[#9A7B4F]">
                  {regionInfo.terrain} · {regionInfo.coordinates}
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-[#6B6255]">
                  {regionInfo.summary}
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F]">
                  Key Preserved Sites
                </p>
                <ul className="space-y-2">
                  {regionInfo.sites.map((site) => (
                    <li key={site} className="flex items-center gap-2.5 text-[14px] text-[#231F1A]">
                      <span className="h-1 w-1 bg-[#9A7B4F]" aria-hidden="true" />
                      {site}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F]">
                  Living Festivals
                </p>
                <ul className="space-y-2">
                  {regionInfo.festivals.map((fest) => (
                    <li key={fest} className="flex items-center gap-2.5 text-[14px] text-[#231F1A]">
                      <span className="h-1 w-1 bg-[#A84A2F]" aria-hidden="true" />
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
