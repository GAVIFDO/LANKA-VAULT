import { motion } from 'framer-motion'
import { ArrowRight, Bookmark } from 'lucide-react'
import { ARCHIVE_PILLARS, MARQUEE_TEXT } from '../data/archiveData'

export default function PillarsSection({ savedIds, onToggleSave }) {
  const repeated = `${MARQUEE_TEXT}${MARQUEE_TEXT}${MARQUEE_TEXT}`

  return (
    <section className="bg-[#F5F0E6] text-[#231F1A]">
      <div className="overflow-hidden border-y border-[#D8CEBD] bg-[#ECE4D4] py-4">
        <div className="marquee-mask w-full overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 48, ease: 'linear', repeat: Infinity }}
            className="flex w-max whitespace-nowrap"
          >
            <span className="font-display pr-2 text-lg font-medium uppercase tracking-[0.2em] text-[#231F1A]/80 sm:text-xl">
              {repeated}
            </span>
            <span
              className="font-display pr-2 text-lg font-medium uppercase tracking-[0.2em] text-[#231F1A]/80 sm:text-xl"
              aria-hidden="true"
            >
              {repeated}
            </span>
          </motion.div>
        </div>
      </div>

      <div id="archive" className="mx-auto max-w-[1380px] scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              Index / Three Curatorial Pillars
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.2vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#231F1A]">
              Foundations of the Collection
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Architectural monuments, regional craft guilds, and ceremonial performance catalogs
            organized for slow study and long-term preservation.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#D8CEBD] border-y border-[#D8CEBD] md:grid-cols-3 md:divide-x md:divide-y-0">
          {ARCHIVE_PILLARS.map((pillar, idx) => {
            const saved = savedIds.includes(pillar.id)
            return (
              <motion.article
                id={`pillar-${pillar.id}`}
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col justify-between py-8 md:px-8 md:py-10 first:md:pl-0 last:md:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#9A7B4F]">
                      {pillar.catalogId}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(pillar.id)}
                      className={`inline-flex items-center gap-1.5 text-[10.5px] font-mono-tech uppercase tracking-[0.14em] transition-colors ${
                        saved ? 'text-[#A84A2F]' : 'text-[#6B6255] hover:text-[#231F1A]'
                      }`}
                      aria-label={
                        saved ? `Remove ${pillar.title} from saved items` : `Save ${pillar.title}`
                      }
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                      <span>{saved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>

                  {pillar.image && (
                    <div className="mt-5 aspect-[16/10] w-full overflow-hidden border border-[#D8CEBD] bg-[#ECE4D4]">
                      <img
                        src={pillar.image}
                        alt={pillar.imageAlt || pillar.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  )}

                  <h3 className="font-display mt-6 text-[28px] font-medium leading-[1.12] tracking-[-0.015em] text-[#231F1A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 font-serif-editorial text-lg italic text-[#9A7B4F]">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-4 text-[14px] leading-[1.68] text-[#6B6255]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#D8CEBD] pt-4">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6B6255]">
                    {pillar.coordinates}
                  </span>
                  <a
                    href={`#${pillar.targetSection}`}
                    className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#231F1A] transition-colors group-hover:text-[#A84A2F]"
                  >
                    <span>{pillar.recordCount}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
