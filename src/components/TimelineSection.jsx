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
      className="relative scroll-mt-20 bg-[#F5F0E6] px-5 py-20 text-[#231F1A] sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D8CEBD] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              Volume III / Chronological Ledger
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,3.7rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
              Archival <span className="italic text-[#A84A2F]">Timeline</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Five historical horizons arranged along an architectural axis, paired below with a
            regional ledger of preserved sites and living festivals.
          </p>
        </div>

        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute left-0 right-0 top-[11px] hidden h-px bg-[#D8CEBD] md:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-3 left-[11px] top-3 w-px bg-[#D8CEBD] md:hidden"
            aria-hidden="true"
          />

          <div
            className="grid grid-cols-1 gap-5 md:grid-cols-5 md:gap-4"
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
                  className="group relative flex items-start gap-4 text-left md:flex-col md:gap-4"
                >
                  <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center bg-[#F5F0E6]">
                    <span
                      className={`h-2.5 w-2.5 rotate-45 border transition-colors ${
                        isActive
                          ? 'border-[#A84A2F] bg-[#A84A2F]'
                          : 'border-[#9A7B4F] bg-[#F5F0E6] group-hover:border-[#A84A2F] group-hover:bg-[#9A7B4F]/25'
                      }`}
                    />
                  </span>
                  <div className="border-b border-transparent pb-2 md:w-full md:border-b-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9A7B4F]">
                      {era.index} · {era.shortSpan}
                    </p>
                    <p
                      className={`font-display mt-1 text-xl font-medium leading-snug transition-colors ${
                        isActive ? 'text-[#231F1A]' : 'text-[#6B6255] group-hover:text-[#231F1A]'
                      }`}
                    >
                      {era.label}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <article className="mt-8 border border-[#D8CEBD] bg-[#F5F0E6]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEra.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 divide-y divide-[#D8CEBD] lg:grid-cols-12 lg:divide-x lg:divide-y-0"
            >
              <div className="p-6 sm:p-9 lg:col-span-7 lg:p-11">
                <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[10.5px] uppercase tracking-[0.18em]">
                  <span className="text-[#A84A2F]">{activeEra.catalogId}</span>
                  <span className="text-[#D8CEBD]">|</span>
                  <span className="text-[#9A7B4F]">{activeEra.span}</span>
                </div>

                <h3 className="font-display mt-4 text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#231F1A]">
                  {activeEra.label}
                </h3>
                <p className="mt-4 max-w-2xl text-[15px] leading-[1.74] text-[#6B6255]">
                  {activeEra.summary}
                </p>

                <div className="mt-8 border-t border-[#D8CEBD] pt-6">
                  <p className="font-mono-tech mb-3.5 text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                    Cultural Highlights
                  </p>
                  <ul className="divide-y divide-[#D8CEBD]/70">
                    {activeEra.breakthroughs.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-4 py-3 text-[14px] leading-relaxed text-[#231F1A]/85"
                      >
                        <span className="font-mono-tech pt-0.5 text-[10px] text-[#A84A2F]">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#ECE4D4]/45 p-6 sm:p-9 lg:col-span-5 lg:p-10">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                    Key Monuments
                  </p>
                  <ul className="mt-4 divide-y divide-[#D8CEBD] border-y border-[#D8CEBD]">
                    {activeEra.monuments.map((site) => (
                      <li
                        key={site}
                        className="flex items-center justify-between py-3 font-display text-xl text-[#231F1A]"
                      >
                        <span>{site}</span>
                        <span className="h-1.5 w-1.5 rotate-45 border border-[#9A7B4F]" aria-hidden="true" />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border border-[#D8CEBD] bg-[#F5F0E6] p-5">
                  <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#6B6255]">Capital</span>
                    <span className="text-[#231F1A]">{activeEra.capital}</span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-[#D8CEBD] pt-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#6B6255]">Region</span>
                    <span className="text-[#231F1A]">{activeEra.region}</span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-[#D8CEBD] pt-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#6B6255]">Coordinates</span>
                    <span className="text-[#9A7B4F]">{activeEra.coordinates}</span>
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
                Regional Index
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
                        layoutId="region-ledger-underline"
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
              className="border-b border-[#D8CEBD]"
            >
              <div className="grid grid-cols-1 divide-y divide-[#D8CEBD] md:grid-cols-12 md:divide-x md:divide-y-0">
                <div className="py-7 md:col-span-4 md:pr-8">
                  <p className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#A84A2F]">
                    <MapPin className="h-3 w-3" />
                    {activeRegion}
                  </p>
                  <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-[0.12em] text-[#9A7B4F]">
                    {regionInfo.terrain}
                  </p>
                  <p className="font-mono-tech mt-0.5 text-[10px] text-[#6B6255]">
                    {regionInfo.coordinates}
                  </p>
                  <p className="mt-4 text-[14px] leading-relaxed text-[#6B6255]">
                    {regionInfo.summary}
                  </p>
                </div>

                <div className="py-7 md:col-span-4 md:px-8">
                  <p className="font-mono-tech mb-4 text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F]">
                    Preserved Sites
                  </p>
                  <ul className="divide-y divide-[#D8CEBD]/70">
                    {regionInfo.sites.map((site, i) => (
                      <li
                        key={site}
                        className="flex items-center gap-3 py-2.5 text-[14px] text-[#231F1A]"
                      >
                        <span className="font-mono-tech text-[10px] text-[#9A7B4F]">
                          0{i + 1}
                        </span>
                        <span>{site}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="py-7 md:col-span-4 md:pl-8">
                  <p className="font-mono-tech mb-4 text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F]">
                    Annual Festivals &amp; Rituals
                  </p>
                  <ul className="divide-y divide-[#D8CEBD]/70">
                    {regionInfo.festivals.map((fest, i) => (
                      <li
                        key={fest}
                        className="flex items-center gap-3 py-2.5 text-[14px] text-[#231F1A]"
                      >
                        <span className="font-mono-tech text-[10px] text-[#A84A2F]">
                          0{i + 1}
                        </span>
                        <span>{fest}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
