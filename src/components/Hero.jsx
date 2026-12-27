import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { useRef } from 'react'

const STATS = [
  { value: '04', label: 'Historic Eras' },
  { value: '06', label: 'Living Crafts' },
  { value: '12+', label: 'Preserved Stories' },
]

export default function Hero({ onNavigate }) {
  const plateRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: plateRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  return (
    <section
      id="overview"
      className="relative bg-[#F5F0E6] pt-[75.5px] text-[#231F1A]"
    >
      <div className="mx-auto max-w-[1380px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-16 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16">
          <div className="flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F]"
            >
              Archive No. 001 / Sri Lanka
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-6 text-[clamp(3.15rem,6.4vw,5.7rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#231F1A]"
            >
              Timeless Stone,
              <br />
              <span className="italic text-[#A84A2F]">Living Craft.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-[490px] text-[15.5px] leading-[1.7] text-[#6B6255]"
            >
              An architectural monograph preserving Sri Lanka&apos;s rock citadels, hydraulic
              kingdoms, ancestral looms, and oral traditions in quiet enduring record.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate('chronicles')}
                className="group inline-flex items-center gap-3 bg-[#1D1A16] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F0E6] transition-colors hover:bg-[#A84A2F]"
              >
                <span>Explore Chronicles</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('timeline')}
                className="group inline-flex items-center gap-3 border border-[#231F1A]/40 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#231F1A] transition-colors hover:border-[#231F1A] hover:bg-[#ECE4D4]"
              >
                <span>View Timeline</span>
                <ArrowDownRight className="h-3.5 w-3.5 text-[#6B6255] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#A84A2F]" />
              </button>
            </motion.div>
          </div>

          <motion.figure
            ref={plateRef}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full"
          >
            <div className="relative pr-3 pb-3 sm:pr-4 sm:pb-4">
              <div
                className="pointer-events-none absolute bottom-0 left-3 right-0 top-3 border border-[#D8CEBD] sm:left-4 sm:top-4"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D8CEBD] bg-[#ECE4D4] lg:aspect-[5/6] lg:max-h-[600px]">
                <motion.img
                  src="/images/sigiriya.jpg"
                  alt="Sigiriya Rock Fortress rising above ancient water gardens in Sri Lanka"
                  style={{ y: imageY }}
                  className="h-[112%] w-full -translate-y-[5%] object-cover object-center"
                />
              </div>
            </div>

            <figcaption className="font-mono-tech mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#6B6255]">
              <span>Plate 01 · Sigiriya Rock Fortress · 477 CE</span>
              <span className="text-[#9A7B4F]">7.9570° N, 80.7603° E</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>

      <div className="border-t border-[#D8CEBD]">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 divide-y divide-[#D8CEBD] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex items-baseline justify-between px-5 py-6 sm:justify-start sm:gap-4 sm:px-8 lg:px-12"
            >
              <span className="font-display text-3xl font-medium tracking-[-0.02em] text-[#231F1A] sm:text-4xl">
                {stat.value}
              </span>
              <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#6B6255]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
