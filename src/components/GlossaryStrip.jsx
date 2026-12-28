import { motion } from 'framer-motion'
import { Square, Volume2 } from 'lucide-react'
import { GLOSSARY_TERMS } from '../data/glossary'

function GlossaryStrip({ audio }) {
  const onListen = (term) => {
    if (!audio) return
    if (audio.activeId === term.id) {
      audio.stop()
      return
    }
    audio.play(`${term.translit}. ${term.category}. ${term.definition}`, term.id)
  }

  return (
    <section
      id="glossary"
      className="scroll-mt-20 border-y border-[#C9BBA4] bg-[#ECE4D4] px-5 py-20 text-[#231F1A] sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#C9BBA4] pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="vault-label text-[10.5px]">Bilingual Index / Sinhala &amp; English</p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.2vw,3.45rem)] font-normal leading-[1.05] tracking-[-0.02em] text-[#231F1A]">
              Cultural <span className="italic text-[#A84A2F]">Glossary</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Eight terms from the archive in Sinhala script, phonetic pronunciation, and short
            gallery notes. Select Listen to hear the English guide entry.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-2 gap-px border border-[#C9BBA4] bg-[#C9BBA4] lg:grid-cols-4"
        >
          {GLOSSARY_TERMS.map((term) => {
            const playing = audio?.activeId === term.id
            const paused = playing && audio.paused
            return (
              <article
                key={term.id}
                className="flex h-full flex-col justify-between bg-[#F5F0E6] p-3.5 transition-colors hover:bg-[#FAF6EE] sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 font-mono-tech text-[9px] uppercase tracking-[0.16em] sm:text-[9.5px]">
                    <span className="text-[#7C6037]">{term.category}</span>
                    <span className="hidden text-[#6B6255] sm:inline">{term.catalogId}</span>
                  </div>

                  <p
                    lang="si"
                    className="font-sinhala mt-3.5 text-[18px] font-medium leading-[1.48] text-[#231F1A] sm:mt-4 sm:text-[26px]"
                  >
                    {term.sinhala}
                  </p>

                  <p className="font-display mt-1.5 text-[19px] font-medium leading-tight text-[#7C6037] sm:text-[22px]">
                    {term.translit}
                  </p>
                  <p className="font-mono-tech mt-0.5 text-[9.5px] tracking-[0.08em] text-[#6B6255] sm:text-[10px]">
                    /{term.phonetic}/
                  </p>

                  <p className="mt-3 text-[12px] leading-[1.6] text-[#231F1A]/80 sm:mt-3.5 sm:text-[13px] sm:leading-[1.65]">
                    {term.definition}
                  </p>
                </div>

                {audio?.supported && (
                  <div className="vault-rule mt-4 flex items-center justify-between border-t pt-3 sm:mt-5">
                    <button
                      type="button"
                      onClick={() => onListen(term)}
                      className={`font-mono-tech inline-flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.14em] transition-colors ${
                        playing ? 'text-[#A84A2F]' : 'text-[#231F1A] hover:text-[#A84A2F]'
                      }`}
                      aria-pressed={playing}
                      aria-label={
                        playing
                          ? `Stop pronunciation guide for ${term.translit}`
                          : `Listen to pronunciation guide for ${term.translit}`
                      }
                    >
                      {playing ? (
                        <>
                          <span className="inline-flex items-end gap-[2px]" aria-hidden="true">
                            <span
                              className={`lv-audio-bar ${paused ? 'is-paused' : ''}`}
                              style={{ animationDelay: '0ms' }}
                            />
                            <span
                              className={`lv-audio-bar ${paused ? 'is-paused' : ''}`}
                              style={{ animationDelay: '220ms' }}
                            />
                            <span
                              className={`lv-audio-bar ${paused ? 'is-paused' : ''}`}
                              style={{ animationDelay: '440ms' }}
                            />
                          </span>
                          <Square className="h-2.5 w-2.5 fill-current" />
                          <span>Stop</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3 w-3 text-[#7C6037]" />
                          <span>Listen</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default GlossaryStrip
