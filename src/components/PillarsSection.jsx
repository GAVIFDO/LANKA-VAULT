import { motion } from 'framer-motion'
import { ArrowRight, Bookmark } from 'lucide-react'
import { MARQUEE_TEXT, PILLARS } from '../data/nav'

function PillarsSection({ savedIds, toggleSave }) {
  const ticker = `${MARQUEE_TEXT}${MARQUEE_TEXT}${MARQUEE_TEXT}`

  return (
    <section className="bg-[#F5F0E6] text-[#231F1A]">
      <div className="vault-rule overflow-hidden border-y bg-[#ECE4D4] py-4">
        <div className="marquee-mask w-full overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 48, ease: 'linear', repeat: Infinity }}
            className="flex w-max whitespace-nowrap"
          >
            <span className="font-display pr-2 text-lg font-medium uppercase tracking-[0.2em] text-[#231F1A]/80 sm:text-xl">
              {ticker}
            </span>
            <span
              className="font-display pr-2 text-lg font-medium uppercase tracking-[0.2em] text-[#231F1A]/80 sm:text-xl"
              aria-hidden="true"
            >
              {ticker}
            </span>
          </motion.div>
        </div>
      </div>

      <div id="archive" className="mx-auto max-w-[1380px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="vault-label text-[10.5px]">Index / Three Curatorial Pillars</p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.2vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#231F1A]">
              Foundations of the Collection
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Site dossiers, craft guild notes, and festival records organized by historical
            subject and district.
          </p>
        </motion.div>

        <div className="vault-rule grid grid-cols-1 divide-y divide-[#D8CEBD] border-y md:grid-cols-3 md:divide-x md:divide-y-0">
          {PILLARS.map((item, idx) => {
            const isSaved = savedIds.includes(item.id)
            return (
              <motion.article
                id={`pillar-${item.id}`}
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col justify-between py-8 md:px-8 md:py-10 first:md:pl-0 last:md:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="vault-label text-[10.5px] tracking-[0.18em]">
                      {item.catalogId}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSave(item.id)}
                      className={`font-mono-tech inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                        isSaved ? 'text-[#A84A2F]' : 'text-[#6B6255] hover:text-[#231F1A]'
                      }`}
                      aria-label={
                        isSaved ? `Remove ${item.title} from saved items` : `Save ${item.title}`
                      }
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      <span>{isSaved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>

                  <div className="vault-rule relative mt-5 aspect-[16/10] w-full overflow-hidden border bg-[#ECE4D4]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16]/40 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-display mt-6 text-[28px] font-medium leading-[1.12] tracking-[-0.015em] text-[#231F1A]">
                    {item.title}
                  </h3>
                  <p className="font-serif-editorial mt-1.5 text-lg italic text-[#7C6037]">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 text-[14px] leading-[1.68] text-[#6B6255]">
                    {item.description}
                  </p>
                </div>

                <div className="vault-rule mt-8 flex items-center justify-between border-t pt-4">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6B6255]">
                    {item.coordinates}
                  </span>
                  <a
                    href={`#${item.target}`}
                    className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#231F1A] transition-colors group-hover:text-[#A84A2F]"
                  >
                    <span>{item.recordCount}</span>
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

export default PillarsSection
