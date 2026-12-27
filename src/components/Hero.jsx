import { motion } from 'framer-motion'
import { ArrowUpRight, Compass, Landmark, Sparkles } from 'lucide-react'
import { DOCK_LINKS, ORBIT_PILLS } from '../data/archiveData'

const TICKS = Array.from({ length: 72 }, (_, i) => i * 5)
const CARDINALS = [0, 90, 180, 270]
const PETALS = Array.from({ length: 8 }, (_, i) => i * 45)

const DOCK_ICONS = {
  chronicles: Landmark,
  crafts: Sparkles,
  timeline: Compass,
}

function HeritageAstrolabe() {
  return (
    <div
      className="pointer-events-none relative aspect-square w-[min(680px,92vw,74svh)] select-none"
      aria-hidden="true"
    >
      <div
        className="absolute inset-[10%] rounded-full blur-[70px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,77,0,0.12) 0%, rgba(212,161,90,0.06) 42%, transparent 72%)',
        }}
      />

      <svg
        viewBox="0 0 800 800"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <circle cx="400" cy="400" r="386" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <circle cx="400" cy="400" r="362" stroke="rgba(212,161,90,0.16)" strokeWidth="1" />
        <circle cx="400" cy="400" r="310" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <circle cx="400" cy="400" r="256" stroke="rgba(212,161,90,0.2)" strokeWidth="1" />

        {TICKS.map((deg) => {
          const major = deg % 30 === 0
          const inner = major ? 348 : 356
          const outer = major ? 372 : 366
          return (
            <line
              key={deg}
              x1="400"
              y1={400 - outer}
              x2="400"
              y2={400 - inner}
              transform={`rotate(${deg} 400 400)`}
              stroke={major ? 'rgba(212,161,90,0.58)' : 'rgba(244,244,245,0.18)'}
              strokeWidth={major ? 1.4 : 0.85}
            />
          )
        })}

        {CARDINALS.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 400 400)`}>
            <path d="M400 8L405 19L400 30L395 19Z" fill="rgba(255,77,0,0.72)" />
            <circle cx="400" cy="90" r="2.2" fill="rgba(212,161,90,0.65)" />
          </g>
        ))}

        {PETALS.map((deg) => (
          <path
            key={deg}
            d="M400 176C418 228 418 272 400 304C382 272 382 228 400 176Z"
            transform={`rotate(${deg} 400 400)`}
            stroke="rgba(212,161,90,0.08)"
            strokeWidth="1"
          />
        ))}
      </svg>

      <motion.svg
        viewBox="0 0 800 800"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 96, ease: 'linear', repeat: Infinity }}
        style={{ transformOrigin: '50% 50%' }}
      >
        <circle
          cx="400"
          cy="400"
          r="336"
          stroke="rgba(212,161,90,0.34)"
          strokeWidth="1.2"
          strokeDasharray="124 62 42 62"
        />
        <circle cx="400" cy="64" r="3.5" fill="#D4A15A" fillOpacity="0.85" />
        <circle cx="400" cy="736" r="3.5" fill="#D4A15A" fillOpacity="0.85" />
      </motion.svg>

      <motion.svg
        viewBox="0 0 800 800"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full"
        fill="none"
        animate={{ rotate: -360 }}
        transition={{ duration: 72, ease: 'linear', repeat: Infinity }}
        style={{ transformOrigin: '50% 50%' }}
      >
        <circle
          cx="400"
          cy="400"
          r="284"
          stroke="rgba(255,77,0,0.38)"
          strokeWidth="1.25"
          strokeDasharray="78 102 26 102"
        />
        <circle cx="684" cy="400" r="3" fill="#FF4D00" fillOpacity="0.92" />
        <circle cx="116" cy="400" r="3" fill="#FF4D00" fillOpacity="0.92" />
      </motion.svg>

      <div
        className="absolute inset-[18%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(10,10,11,0.82) 0%, rgba(10,10,11,0.52) 56%, rgba(10,10,11,0) 100%)',
        }}
      />
    </div>
  )
}

function OrbitPill({ pill, delay, onNavigate, align = 'left' }) {
  const dotColor =
    pill.accent === 'ember'
      ? 'bg-[#FF4D00] shadow-[0_0_8px_rgba(255,77,0,0.9)]'
      : 'bg-[#D4A15A] shadow-[0_0_8px_rgba(212,161,90,0.8)]'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center gap-3 ${align === 'right' ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <motion.a
        href={pill.href}
        onClick={(e) => {
          e.preventDefault()
          onNavigate(pill.href.replace('#', ''))
        }}
        animate={{ y: [-3.5, 3.5, -3.5] }}
        transition={{
          duration: 5.4 + delay * 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="smoked-glass group inline-flex w-full max-w-[168px] items-center justify-between gap-2.5 rounded-full px-4 py-2.5 transition hover:border-[#FF4D00]/45 hover:bg-white/[0.06]"
      >
        <span className="flex items-center gap-2">
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} />
          <span className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#F4F4F5]">
            {pill.label}
          </span>
        </span>
        <span className="font-mono-tech text-[9px] text-[#D4A15A]/80 transition-colors group-hover:text-[#FF4D00]">
          {pill.index}
        </span>
      </motion.a>
      <span
        className={`hidden h-px w-8 xl:block ${
          align === 'left'
            ? 'bg-gradient-to-r from-white/15 to-transparent'
            : 'bg-gradient-to-l from-white/15 to-transparent'
        }`}
        aria-hidden="true"
      />
    </motion.div>
  )
}

export default function Hero({ onNavigate }) {
  const leftPills = ORBIT_PILLS.filter((p) => p.side === 'left')
  const rightPills = ORBIT_PILLS.filter((p) => p.side === 'right')

  return (
    <section
      id="overview"
      className="relative z-10 flex min-h-[100svh] flex-col justify-between overflow-x-clip px-4 pb-8 pt-[104px] sm:px-6 lg:px-8 lg:pb-10"
    >
      <div className="hero-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-[1220px] flex-1 items-center justify-center py-4 lg:py-0">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <HeritageAstrolabe />
        </div>

        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[204px_minmax(0,1fr)_204px] lg:gap-4">
          <div className="hidden h-[240px] flex-col justify-between lg:flex">
            {leftPills.map((pill, idx) => (
              <OrbitPill
                key={pill.id}
                pill={pill}
                delay={0.45 + idx * 0.14}
                onNavigate={onNavigate}
                align="left"
              />
            ))}
          </div>

          <div className="mx-auto flex max-w-[660px] flex-col items-center px-2 text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="smoked-glass mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF4D00] shadow-[0_0_8px_#FF4D00]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#D4A15A]">
                LV-0001 · 07.9570° N, 80.7603° E
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-balance text-[clamp(2.45rem,5.2vw,4.7rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-[#F4F4F5]"
            >
              Preserving Lanka&apos;s{' '}
              <span className="molten-text inline-block">living heritage.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[500px] text-[15px] leading-relaxed text-[#8A8A93] sm:text-base"
            >
              An obsidian digital sanctuary documenting Sri Lanka&apos;s stone citadels,
              guild craft lineages, and living oral traditions across two millennia.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono-tech mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.22em] text-[#D4A15A]/85"
            >
              <span>2,500+ Years</span>
              <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />
              <span>356 Cataloged Records</span>
              <span className="hidden h-1 w-1 rounded-full bg-white/20 sm:inline-block" aria-hidden="true" />
              <span className="w-full sm:w-auto">9 Provinces</span>
            </motion.div>

            <div className="mt-8 grid w-full max-w-[360px] grid-cols-2 gap-3 lg:hidden">
              {ORBIT_PILLS.map((pill) => {
                const dotColor =
                  pill.accent === 'ember'
                    ? 'bg-[#FF4D00] shadow-[0_0_8px_rgba(255,77,0,0.9)]'
                    : 'bg-[#D4A15A] shadow-[0_0_8px_rgba(212,161,90,0.8)]'
                return (
                  <a
                    key={pill.id}
                    href={pill.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(pill.href.replace('#', ''))
                    }}
                    className="smoked-glass inline-flex items-center justify-between rounded-full px-3.5 py-2.5"
                  >
                    <span className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                      <span className="font-mono-tech text-[9.5px] tracking-[0.16em] text-[#F4F4F5]">
                        {pill.label}
                      </span>
                    </span>
                    <span className="font-mono-tech text-[9px] text-[#D4A15A]/75">
                      {pill.index}
                    </span>
                  </a>
                )
              })}
            </div>
          </div>

          <div className="hidden h-[240px] flex-col items-end justify-between lg:flex">
            {rightPills.map((pill, idx) => (
              <OrbitPill
                key={pill.id}
                pill={pill}
                delay={0.52 + idx * 0.14}
                onNavigate={onNavigate}
                align="right"
              />
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto mt-6 w-full max-w-fit"
      >
        <div className="smoked-glass flex flex-wrap items-center justify-center gap-1 rounded-2xl p-1.5 sm:flex-nowrap sm:rounded-full">
          {DOCK_LINKS.map((item, idx) => {
            const Icon = DOCK_ICONS[item.id]
            return (
              <div key={item.id} className="flex items-center">
                {idx > 0 && (
                  <span
                    className="mx-1 hidden h-5 w-px bg-white/[0.09] sm:block"
                    aria-hidden="true"
                  />
                )}
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(item.id)
                  }}
                  className="group inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[12.5px] font-medium text-[#8A8A93] transition hover:bg-white/[0.07] hover:text-[#F4F4F5]"
                >
                  <Icon className="h-3.5 w-3.5 text-[#D4A15A] transition-colors group-hover:text-[#FF4D00]" />
                  <span className="whitespace-nowrap">{item.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF4D00] group-hover:opacity-100" />
                </a>
              </div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
