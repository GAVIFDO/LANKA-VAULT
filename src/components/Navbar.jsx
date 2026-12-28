import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, Search, User, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/nav'

function ArchMark() {
  return (
    <svg width="24" height="26" viewBox="0 0 24 26" fill="none" className="shrink-0" aria-hidden="true">
      <path d="M3 24V12C3 6.5 7 3 12 2C17 3 21 6.5 21 12V24" stroke="#231F1A" strokeWidth="1.25" />
      <path d="M8 24V14.5C8 10.8 9.8 8.4 12 7.6C14.2 8.4 16 10.8 16 14.5V24" stroke="#A84A2F" strokeWidth="1.1" />
      <line x1="1" y1="24" x2="23" y2="24" stroke="#231F1A" strokeWidth="1.25" />
    </svg>
  )
}

function Navbar({
  activeId,
  onNav,
  savedCount,
  onOpenSaved,
  onOpenSubmit,
  onOpenSearch,
  user,
  onOpenAuth,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const accountLabel = user
    ? (user.displayName || user.email || 'Account').split(' ')[0]
    : 'Sign In'

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 36, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const pick = (id) => {
    setMenuOpen(false)
    onNav(id)
  }

  return (
    <>
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-[80] h-[1.5px] bg-[#D8CEBD]/45">
        <motion.div className="h-full w-full origin-left bg-[#A84A2F]" style={{ scaleX }} />
      </div>

      <header
        className={`vault-rule fixed left-0 right-0 top-[1.5px] z-[65] border-b transition-colors duration-300 ${
          scrolled || menuOpen ? 'bg-[#F5F0E6]/95 backdrop-blur-md' : 'bg-[#F5F0E6]'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between gap-2.5 px-5 sm:gap-6 sm:px-8 lg:px-12">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault()
              pick('overview')
            }}
            className="flex shrink-0 items-center gap-2.5 sm:gap-3.5"
          >
            <ArchMark />
            <span className="font-display text-[16px] font-medium uppercase tracking-[0.15em] text-[#231F1A] sm:text-[20px] sm:tracking-[0.22em]">
              Lanka Vault
            </span>
          </a>

          <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = activeId === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    pick(link.id)
                  }}
                  className={`vault-tab whitespace-nowrap py-2 pb-2 ${active ? 'is-active' : ''}`}
                >
                  {link.label}
                  {active && (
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

          <div className="flex shrink-0 items-center gap-2 sm:gap-3.5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="vault-icon-btn h-8 w-8 sm:h-9 sm:w-9"
              aria-label="Search archive catalog (Ctrl+K)"
              title="Search archive (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onOpenSaved}
              className="font-mono-tech whitespace-nowrap text-[10.5px] uppercase tracking-[0.1em] text-[#231F1A] transition-colors hover:text-[#A84A2F] sm:text-[11px] sm:tracking-[0.12em]"
              aria-label={`Open saved items (${savedCount})`}
            >
              Saved ({savedCount})
            </button>

            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden items-center gap-1.5 border border-[#D8CEBD] px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#231F1A] transition-colors hover:border-[#231F1A] hover:bg-[#ECE4D4]/75 sm:inline-flex"
              aria-label={user ? `Account menu for ${user.displayName || user.email}` : 'Sign in'}
            >
              <User className="h-3.5 w-3.5 text-[#7C6037]" aria-hidden="true" />
              <span className="max-w-[84px] truncate">{accountLabel}</span>
            </button>

            <button
              type="button"
              onClick={onOpenSubmit}
              className="vault-btn-outline hidden px-3.5 py-2 lg:inline-flex xl:px-4"
            >
              Contribute
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="vault-icon-btn h-9 w-9 lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-nav-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="vault-rule overflow-hidden border-t bg-[#F5F0E6] lg:hidden"
            >
              <div className="flex flex-col divide-y divide-[#D8CEBD] px-5 py-2 sm:px-8">
                {NAV_LINKS.map((link) => {
                  const active = activeId === link.id
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        pick(link.id)
                      }}
                      className={`flex items-center justify-between py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors hover:text-[#A84A2F] ${
                        active ? 'text-[#A84A2F]' : 'text-[#231F1A]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {active && <span className="h-1.5 w-1.5 bg-[#A84A2F]" aria-hidden="true" />}
                    </a>
                  )
                })}
                <div className="grid grid-cols-1 gap-2.5 py-4 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false)
                      onOpenAuth()
                    }}
                    className="vault-btn-outline w-full border-[#C9BBA4] py-2.5 hover:border-[#231F1A]"
                  >
                    <User className="h-3.5 w-3.5 text-[#7C6037]" aria-hidden="true" />
                    <span className="truncate">{user ? accountLabel : 'Sign In'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false)
                      onOpenSubmit()
                    }}
                    className="vault-btn w-full py-2.5"
                  >
                    Contribute
                  </button>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

export default Navbar
