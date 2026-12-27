import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Bookmark, Feather, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/archiveData'

function LankaVaultEmblem() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 40 40"
      fill="none"
      className="shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="rgba(20,20,24,0.72)"
        stroke="rgba(255,255,255,0.12)"
      />
      <path
        d="M10 30V19.5C10 13.6 14.5 9 20 7C25.5 9 30 13.6 30 19.5V30"
        stroke="#D4A15A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 13.2C17.2 16.4 16.2 19.8 16.2 22.4C16.2 24.5 17.9 26.2 20 26.2C22.1 26.2 23.8 24.5 23.8 22.4C23.8 19.8 22.8 16.4 20 13.2Z"
        stroke="#FF4D00"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M20 26.2C17.4 26.2 14.9 24.8 13.3 22.5C15.2 21.6 17.6 22.3 20 24.6"
        stroke="#F4F4F5"
        strokeOpacity="0.72"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M20 26.2C22.6 26.2 25.1 24.8 26.7 22.5C24.8 21.6 22.4 22.3 20 24.6"
        stroke="#F4F4F5"
        strokeOpacity="0.72"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1="8.5"
        y1="30"
        x2="31.5"
        y2="30"
        stroke="rgba(244,244,245,0.52)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Navbar({
  activeSection,
  onNavigate,
  savedCount,
  onOpenSaved,
  onOpenSubmit,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { scrollYProgress } = useScroll()
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (id) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-[80] h-[2px] bg-white/[0.04]">
        <motion.div
          className="h-full w-full origin-left"
          style={{
            scaleX: progressScaleX,
            background: 'linear-gradient(90deg, #D4A15A 0%, #FF4D00 58%, #FF8C42 100%)',
            boxShadow: '0 0 12px rgba(255, 77, 0, 0.85), 0 0 4px rgba(255, 160, 80, 0.9)',
          }}
        />
      </div>

      <header
        className={`fixed left-0 right-0 top-[2px] z-[65] transition-all duration-300 ${
          scrolled
            ? 'smoked-glass border-x-0 border-t-0'
            : 'border-b border-white/[0.06] bg-[#0A0A0B]/35 backdrop-blur-xl'
        }`}
      >
        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('overview')
            }}
            className="group flex shrink-0 items-center gap-3 focus:outline-none"
          >
            <LankaVaultEmblem />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-semibold tracking-[0.22em] text-[#F4F4F5] transition-colors group-hover:text-white">
                LANKA VAULT
              </span>
              <span className="font-mono-tech mt-1 text-[9px] uppercase tracking-[0.28em] text-[#D4A15A]/80">
                Archive · 07°N 80°E
              </span>
            </div>
          </a>

          <nav
            className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] p-1 backdrop-blur-md lg:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(link.id)
                  }}
                  className={`relative whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium tracking-wide transition-colors ${
                    isActive ? 'text-[#F4F4F5]' : 'text-[#8A8A93] hover:text-[#F4F4F5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#FF4D00]/35 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_0_18px_rgba(255,77,0,0.18)]"
                    />
                  )}
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenSaved}
              className="smoked-glass group inline-flex items-center gap-2 rounded-full px-3 py-2 text-[12px] font-medium text-[#F4F4F5] transition hover:border-[#D4A15A]/45 sm:px-3.5"
              aria-label={`Open saved items (${savedCount})`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 transition-colors ${
                  savedCount > 0 ? 'fill-[#FF4D00] text-[#FF4D00]' : 'text-[#8A8A93] group-hover:text-[#F4F4F5]'
                }`}
              />
              <span className="hidden sm:inline">Saved</span>
              <span
                className={`font-mono-tech inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-medium ${
                  savedCount > 0
                    ? 'bg-[#D4A15A]/20 text-[#D4A15A] ring-1 ring-[#D4A15A]/40'
                    : 'bg-white/[0.06] text-[#8A8A93]'
                }`}
              >
                {savedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenSubmit}
              className="hidden items-center gap-2 rounded-full border border-[#FF4D00]/55 bg-[#FF4D00]/[0.14] px-4 py-2 text-[12px] font-medium tracking-wide text-[#F4F4F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_24px_rgba(255,77,0,0.2)] transition hover:border-[#FF4D00]/90 hover:bg-[#FF4D00]/25 sm:inline-flex"
            >
              <Feather className="h-3.5 w-3.5 text-[#FF8C42]" />
              <span>Submit Story</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="smoked-glass inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F4F4F5] lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/[0.08] bg-[#0A0A0B]/92 backdrop-blur-2xl lg:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleLinkClick(link.id)
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'border border-[#FF4D00]/35 bg-white/[0.06] text-[#F4F4F5]'
                          : 'text-[#8A8A93] hover:bg-white/[0.04] hover:text-[#F4F4F5]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-[#FF4D00] shadow-[0_0_8px_#FF4D00]' : 'bg-white/15'
                        }`}
                      />
                    </a>
                  )
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenSubmit()
                  }}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF4D00]/55 bg-[#FF4D00]/16 px-4 py-3 text-sm font-medium text-[#F4F4F5] sm:hidden"
                >
                  <Feather className="h-4 w-4 text-[#FF8C42]" />
                  Submit Story
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
