import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { ArrowUpRight, Bookmark, Flame, Landmark, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { ARCHIVE_PILLARS, MARQUEE_TEXT } from '../data/archiveData'

const PILLAR_ICONS = {
  landmark: Landmark,
  sparkles: Sparkles,
  flame: Flame,
}

function wrapPercent(min, max, value) {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

function VelocityMarqueeRow({ text, baseVelocity, outline = false }) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 52,
    stiffness: 380,
  })
  const velocityFactor = useTransform(smoothVelocity, [-1600, 0, 1600], [-3.2, 0, 3.2], {
    clamp: true,
  })
  const skewX = useTransform(smoothVelocity, [-1600, 0, 1600], [2, 0, -2], {
    clamp: true,
  })

  const x = useTransform(baseX, (v) => `${wrapPercent(-50, 0, v)}%`)
  const directionRef = useRef(baseVelocity < 0 ? -1 : 1)

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000
    const boost = velocityFactor.get()
    if (boost < -0.05) {
      directionRef.current = baseVelocity < 0 ? 1 : -1
    } else if (boost > 0.05) {
      directionRef.current = baseVelocity < 0 ? -1 : 1
    }
    let moveBy = baseVelocity * dt
    moveBy += directionRef.current * Math.abs(baseVelocity) * Math.abs(boost) * dt * 0.9
    baseX.set(baseX.get() + moveBy)
  })

  const repeated = `${text}${text}${text}`

  return (
    <div className="marquee-mask w-full overflow-hidden py-1.5">
      <motion.div style={{ x, skewX }} className="flex w-max whitespace-nowrap will-change-transform">
        <span
          className={`font-display pr-2 text-[clamp(1.65rem,4vw,3.35rem)] font-semibold uppercase tracking-[0.06em] ${
            outline ? 'marquee-outline' : 'text-[#F4F4F5]'
          }`}
        >
          {repeated}
        </span>
        <span
          className={`font-display pr-2 text-[clamp(1.65rem,4vw,3.35rem)] font-semibold uppercase tracking-[0.06em] ${
            outline ? 'marquee-outline' : 'text-[#F4F4F5]'
          }`}
          aria-hidden="true"
        >
          {repeated}
        </span>
      </motion.div>
    </div>
  )
}

function SpotlightCard({ pillar, index, saved, onToggleSave }) {
  const cardRef = useRef(null)
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.4 })
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.4 })

  const Icon = PILLAR_ICONS[pillar.icon] || Landmark

  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = e.clientX - rect.left
    const py = e.clientY - rect.top
    const nx = px / rect.width - 0.5
    const ny = py / rect.height - 0.5

    rawRotateX.set(-ny * 13)
    rawRotateY.set(nx * 13)
    el.style.setProperty('--mx', `${px}px`)
    el.style.setProperty('--my', `${py}px`)
    el.style.setProperty('--spot', '1')
  }

  const handlePointerLeave = () => {
    const el = cardRef.current
    rawRotateX.set(0)
    rawRotateY.set(0)
    if (el) {
      el.style.setProperty('--spot', '0')
    }
  }

  return (
    <motion.div
      id={pillar.id === 'timeline' ? 'timeline' : `pillar-${pillar.id}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.72, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className="scroll-mt-28"
    >
      <motion.article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          '--mx': '50%',
          '--my': '50%',
          '--spot': '0',
        }}
        className="smoked-glass group relative flex h-full min-h-[390px] flex-col justify-between rounded-[26px] p-7 transition-colors"
      >
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]"
          aria-hidden="true"
        >
          <div
            className="spotlight-border-layer absolute inset-0 rounded-[26px] transition-opacity duration-300"
            style={{
              opacity: 'var(--spot)',
              background:
                'radial-gradient(290px circle at var(--mx) var(--my), rgba(255,77,0,0.92), rgba(212,161,90,0.42) 38%, transparent 68%)',
            }}
          />

          <div
            className="absolute inset-0 rounded-[26px] transition-opacity duration-300"
            style={{
              opacity: 'var(--spot)',
              background:
                'radial-gradient(340px circle at var(--mx) var(--my), rgba(255,77,0,0.13), rgba(212,161,90,0.04) 40%, transparent 72%)',
            }}
          />
        </div>

        <div className="relative z-10" style={{ transform: 'translateZ(26px)' }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[11px] font-medium tracking-[0.22em] text-[#D4A15A]">
                {pillar.catalogId}
              </p>
              <p className="font-mono-tech mt-1 text-[10px] tracking-[0.16em] text-[#8A8A93]">
                {pillar.era}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleSave(pillar.id)}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition ${
                saved
                  ? 'border-[#FF4D00]/65 bg-[#FF4D00]/20 text-[#FF4D00] shadow-[0_0_16px_rgba(255,77,0,0.28)]'
                  : 'border-white/[0.1] bg-white/[0.03] text-[#8A8A93] hover:border-[#D4A15A]/50 hover:text-[#F4F4F5]'
              }`}
              aria-label={saved ? `Remove ${pillar.title} from saved items` : `Save ${pillar.title}`}
            >
              <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="mt-8 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4A15A]/25 bg-gradient-to-br from-[#FF4D00]/18 to-[#D4A15A]/8 text-[#FF8C42] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
            <Icon className="h-5 w-5" />
          </div>

          <h3 className="font-display mt-6 text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
            {pillar.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-[#D4A15A]/90">{pillar.subtitle}</p>
          <p className="mt-4 text-[14px] leading-relaxed text-[#8A8A93]">{pillar.description}</p>
        </div>

        <div className="relative z-10 mt-8" style={{ transform: 'translateZ(20px)' }}>
          <div className="flex flex-wrap gap-2">
            {pillar.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-tech rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[10px] tracking-[0.08em] text-[#F4F4F5]/80"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
            <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#D4A15A]/90">
              {pillar.coordinates}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F4F4F5] transition-colors group-hover:text-[#FF4D00]">
              {pillar.recordCount}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

export default function PillarsSection({ savedIds, onToggleSave }) {
  return (
    <section className="relative z-10 pb-24 pt-6 sm:pb-28">
      <div className="border-y border-white/[0.07] bg-white/[0.012] py-6 sm:py-8">
        <VelocityMarqueeRow text={MARQUEE_TEXT} baseVelocity={-1.85} />
        <div className="mt-1 sm:mt-2">
          <VelocityMarqueeRow text={MARQUEE_TEXT} baseVelocity={1.55} outline />
        </div>
      </div>

      <div id="archive" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#D4A15A]">
              Archive Pillars · 03 Curated Collections
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5]">
              Foundations of the Vault
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#8A8A93]">
            Hover each dossier to inspect dimensional glass optics, or bookmark pillars directly
            to your personal reading vault.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ARCHIVE_PILLARS.map((pillar, index) => (
            <SpotlightCard
              key={pillar.id}
              pillar={pillar}
              index={index}
              saved={savedIds.includes(pillar.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
