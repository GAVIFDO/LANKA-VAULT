import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/archiveData'

function ArchMark() {
  return (
    <svg
      width="24"
      height="26"
      viewBox="0 0 24 26"
      fill="none"
      className="shrink-0"
      aria-hidden="true"
    >
      <path
        d="M3 24V12C3 6.5 7 3 12 2C17 3 21 6.5 21 12V24"
        stroke="#231F1A"
        strokeWidth="1.25"
      />
      <path
        d="M8 24V14.5C8 10.8 9.8 8.4 12 7.6C14.2 8.4 16 10.8 16 14.5V24"
        stroke="#A84A2F"
        strokeWidth="1.1"
      />
      <line x1="1" y1="24" x2="23" y2="24" stroke="#231F1A" strokeWidth="1.25" />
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
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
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
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-[80] h-[1.5px] bg-[#D8CEBD]/45">
        <motion.div
          className="h-full w-full origin-left bg-[#A84A2F]"
          style={{ scaleX: progressScaleX }}
        />
      </div>

      <header
        className={`fixed left-0 right-0 top-[1.5px] z-[65] border-b border-[#D8CEBD] transition-colors duration-300 ${
          scrolled ? 'bg-[#F5F0E6]/92 backdrop-blur-md' : 'bg-[#F5F0E6]'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between gap-2.5 px-4 sm:gap-6 sm:px-8 lg:px-12">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('overview')
            }}
            className="flex shrink-0 items-center gap-2.5 focus:outline-none sm:gap-3.5"
          >
            <ArchMark />
            <span className="font-display text-[16px] font-medium uppercase tracking-[0.15em] text-[#231F1A] sm:text-[20px] sm:tracking-[0.22em]">
              Lanka Vault
            </span>
          </a>

          <nav
            className="hidden items-center gap-7 lg:flex"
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
                  className={`relative whitespace-nowrap py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive ? 'text-[#231F1A]' : 'text-[#6B6255] hover:text-[#231F1A]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onOpenSaved}
              className="font-mono-tech whitespace-nowrap text-[11px] uppercase tracking-[0.12em] text-[#231F1A] transition-colors hover:text-[#A84A2F]"
              aria-label={`Open saved items (${savedCount})`}
            >
              Saved ({savedCount})
            </button>

            <button
              type="button"
              onClick={onOpenSubmit}
              className="hidden border border-[#231F1A] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#231F1A] transition-colors hover:bg-[#1D1A16] hover:text-[#F5F0E6] sm:inline-flex"
            >
              Contribute
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center border border-[#D8CEBD] text-[#231F1A] lg:hidden"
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
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#D8CEBD] bg-[#F5F0E6] lg:hidden"
            >
              <div className="flex flex-col divide-y divide-[#D8CEBD] px-5 py-2 sm:px-8">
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
                      className={`flex items-center justify-between py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] ${
                        isActive ? 'text-[#A84A2F]' : 'text-[#231F1A]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 bg-[#A84A2F]" />}
                    </a>
                  )
                })}
                <div className="py-4 sm:hidden">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenSubmit()
                    }}
                    className="w-full border border-[#231F1A] py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#231F1A] transition-colors hover:bg-[#1D1A16] hover:text-[#F5F0E6]"
                  >
                    Contribute
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
