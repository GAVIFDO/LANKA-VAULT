import { AnimatePresence, motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useState } from 'react'
import { ERAS, REGIONS, REGION_NAMES } from '../data/timeline'

function TimelineSection({ eraId: propEraId, onSelectEra }) {
  const [localEraId, setLocalEraId] = useState(ERAS[0].id)
  const [regionName, setRegionName] = useState(REGION_NAMES[0])

  const eraId = propEraId !== undefined ? propEraId : localEraId
  const setEraId = (id) => (onSelectEra ? onSelectEra(id) : setLocalEraId(id))

  const era = ERAS.find((item) => item.id === eraId) || ERAS[0]
  const region = REGIONS[regionName]

  return (
    <section
      id="timeline"
      className="relative scroll-mt-20 bg-[#F5F0E6] px-5 py-20 text-[#231F1A] sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="vault-rule flex flex-col justify-between gap-6 border-b pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="vault-label text-[10.5px]">Volume III / Chronological Ledger</p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,3.7rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
              Archival <span className="italic text-[#A84A2F]">Timeline</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Five periods from 377 BCE to the present, followed by a province-by-province list
            of preserved sites and annual festivals.
          </p>
        </motion.div>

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
            {ERAS.map((item) => {
              const active = item.id === eraId
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setEraId(item.id)}
                  className="group relative flex items-start gap-4 text-left md:flex-col md:gap-4"
                >
                  <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center bg-[#F5F0E6]">
                    <span
                      className={`h-2.5 w-2.5 rotate-45 border transition-colors ${
                        active
                          ? 'border-[#A84A2F] bg-[#A84A2F]'
                          : 'border-[#9A7B4F] bg-[#F5F0E6] group-hover:border-[#A84A2F] group-hover:bg-[#9A7B4F]/25'
                      }`}
                    />
                  </span>
                  <div className="border-b border-transparent pb-2 md:w-full md:border-b-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#7C6037]">
                      {item.num} · {item.shortSpan}
                    </p>
                    <p
                      className={`font-display mt-1 text-xl font-medium leading-snug transition-colors ${
                        active ? 'text-[#231F1A]' : 'text-[#6B6255] group-hover:text-[#231F1A]'
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="vault-card mt-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={era.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 divide-y divide-[#D8CEBD] lg:grid-cols-12 lg:divide-x lg:divide-y-0"
            >
              <div className="p-6 sm:p-9 lg:col-span-7 lg:p-11">
                <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[10.5px] uppercase tracking-[0.18em]">
                  <span className="text-[#A84A2F]">{era.catalogId}</span>
                  <span className="text-[#D8CEBD]">|</span>
                  <span className="text-[#7C6037]">{era.span}</span>
                </div>

                <h3 className="font-display mt-4 text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#231F1A]">
                  {era.label}
                </h3>
                <p className="mt-4 max-w-2xl text-[15px] leading-[1.74] text-[#6B6255]">
                  {era.summary}
                </p>

                <div className="vault-rule mt-8 border-t pt-6">
                  <p className="vault-label mb-3.5">Cultural Highlights</p>
                  <ul className="divide-y divide-[#D8CEBD]/70">
                    {era.breakthroughs.map((text, idx) => (
                      <li
                        key={text}
                        className="flex items-start gap-4 py-3 text-[14px] leading-relaxed text-[#231F1A]/85"
                      >
                        <span className="font-mono-tech pt-0.5 text-[10px] text-[#A84A2F]">
                          0{idx + 1}
                        </span>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#ECE4D4]/45 p-6 sm:p-9 lg:col-span-5 lg:p-10">
                <div>
                  <figure className="group mb-6">
                    <div className="vault-rule relative aspect-[16/10] w-full overflow-hidden border bg-[#1D1A16]">
                      <img
                        src={era.image}
                        alt={era.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16]/45 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                    <figcaption className="font-mono-tech mt-2 flex items-center justify-between text-[9.5px] uppercase tracking-[0.16em] text-[#6B6255]">
                      <span>Plate {era.num} · {era.capital}</span>
                      <span className="text-[#7C6037]">{era.shortSpan}</span>
                    </figcaption>
                  </figure>

                  <p className="vault-label">Key Monuments</p>
                  <ul className="vault-rule mt-4 divide-y divide-[#D8CEBD] border-y">
                    {era.monuments.map((site) => (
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

                <div className="vault-card mt-8 p-5">
                  <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#6B6255]">Capital</span>
                    <span className="text-[#231F1A]">{era.capital}</span>
                  </div>
                  <div className="vault-rule mt-2.5 flex items-center justify-between border-t pt-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#6B6255]">Region</span>
                    <span className="text-[#231F1A]">{era.region}</span>
                  </div>
                  <div className="vault-rule mt-2.5 flex items-center justify-between border-t pt-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#6B6255]">Coordinates</span>
                    <span className="text-[#7C6037]">{era.coordinates}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.article>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16"
        >
          <div className="vault-rule flex flex-col justify-between gap-5 border-b pb-4 md:flex-row md:items-end">
            <div>
              <p className="vault-label">Regional Index</p>
              <h3 className="font-display mt-1 text-3xl font-normal text-[#231F1A]">
                Sites &amp; Festivals by Province
              </h3>
            </div>

            <div
              className="flex flex-wrap items-center gap-6"
              role="tablist"
              aria-label="Filter heritage sites by Sri Lankan region"
            >
              {REGION_NAMES.map((name) => {
                const active = regionName === name
                return (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setRegionName(name)}
                    className={`vault-tab pb-1 ${active ? 'is-active' : ''}`}
                  >
                    {name}
                    {active && (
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
              key={regionName}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="vault-rule border-b"
            >
              <div className="grid grid-cols-1 divide-y divide-[#D8CEBD] md:grid-cols-12 md:divide-x md:divide-y-0">
                <div className="py-7 md:col-span-4 md:pr-8">
                  <p className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#A84A2F]">
                    <MapPin className="h-3 w-3" />
                    {regionName}
                  </p>
                  <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-[0.12em] text-[#7C6037]">
                    {region.terrain}
                  </p>
                  <p className="font-mono-tech mt-0.5 text-[10px] text-[#6B6255]">
                    {region.coordinates}
                  </p>
                  <p className="mt-4 text-[14px] leading-relaxed text-[#6B6255]">{region.summary}</p>
                </div>

                <div className="py-7 md:col-span-4 md:px-8">
                  <p className="vault-label mb-4">Preserved Sites</p>
                  <ul className="divide-y divide-[#D8CEBD]/70">
                    {region.sites.map((site, idx) => (
                      <li key={site} className="flex items-center gap-3 py-2.5 text-[14px] text-[#231F1A]">
                        <span className="font-mono-tech text-[10px] text-[#7C6037]">0{idx + 1}</span>
                        <span>{site}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="py-7 md:col-span-4 md:pl-8">
                  <p className="vault-label mb-4">Annual Festivals &amp; Rituals</p>
                  <ul className="divide-y divide-[#D8CEBD]/70">
                    {region.festivals.map((fest, idx) => (
                      <li key={fest} className="flex items-center gap-3 py-2.5 text-[14px] text-[#231F1A]">
                        <span className="font-mono-tech text-[10px] text-[#A84A2F]">0{idx + 1}</span>
                        <span>{fest}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export default TimelineSection
