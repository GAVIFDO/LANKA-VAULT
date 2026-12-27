import {
  ArrowUp,
  Check,
  Copy,
  Mail,
  MessageCircle,
} from 'lucide-react'
import { useState } from 'react'

const FOOTER_LINKS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'archive', label: 'Archive Pillars', href: '#archive' },
  { id: 'chronicles', label: 'Chronicles', href: '#chronicles' },
  { id: 'crafts', label: 'Living Crafts', href: '#crafts' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'memories', label: 'Memory Wall', href: '#memories' },
]

const EMAIL_ADDRESS = 'imgavirufdo@gmail.com'
const EMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=imgavirufdo@gmail.com&su=LANKA%20VAULT%20Heritage%20Project'
const WHATSAPP_URL = 'https://wa.me/94719537757'
const INSTAGRAM_URL = 'https://www.instagram.com/gaviya_fdo/'

function FooterEmblem() {
  return (
    <svg
      width="36"
      height="36"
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

export default function Footer({ onNavigate }) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = EMAIL_ADDRESS
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 overflow-x-clip border-t border-white/[0.08] bg-[#0A0A0B]/80 backdrop-blur-xl">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[min(640px,92vw)] -translate-x-1/2 rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,77,0,0.12) 0%, rgba(212,161,90,0.05) 48%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
          <div>
            <div className="flex items-center gap-3.5">
              <FooterEmblem />
              <div>
                <p className="font-display text-lg font-semibold tracking-[0.22em] text-[#F4F4F5]">
                  LANKA VAULT
                </p>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#D4A15A]/80">
                  07.8731° N, 80.7718° E · Living Heritage Archive
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#8A8A93]">
              Keeping Lanka&apos;s stories alive for the next generation.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="smoked-glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#F4F4F5] transition hover:border-[#FF4D00]/55 hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#FF8C42]" />
                <span>WhatsApp</span>
              </a>

              <div className="smoked-glass inline-flex max-w-full items-center gap-1 rounded-full p-1 pr-1.5">
                <a
                  href={EMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-[#F4F4F5] transition hover:text-[#FF8C42]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D4A15A]" />
                  <span>Email</span>
                </a>
                <span className="h-4 w-px bg-white/[0.1]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] transition ${
                    copied
                      ? 'bg-emerald-400/15 text-emerald-300'
                      : 'text-[#8A8A93] hover:bg-white/[0.06] hover:text-[#F4F4F5]'
                  }`}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="smoked-glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#F4F4F5] transition hover:border-[#D4A15A]/55 hover:text-white"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D4A15A"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="#D4A15A" stroke="none" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-6 lg:items-end">
            <div className="w-full lg:text-right">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#D4A15A]">
                Archive Navigation
              </p>
              <nav
                className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 lg:justify-end"
                aria-label="Footer"
              >
                {FOOTER_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(link.id)
                    }}
                    className="text-[13px] font-medium text-[#8A8A93] transition-colors hover:text-[#F4F4F5]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="smoked-glass group inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-[#F4F4F5] transition hover:border-[#FF4D00]/60"
            >
              <span>Back to Top</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] transition-colors group-hover:border-[#FF4D00]/55 group-hover:bg-[#FF4D00]/18">
                <ArrowUp className="h-3.5 w-3.5 text-[#FF8C42] transition-transform group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#8A8A93]">
            © 2026 LANKA VAULT.
          </p>
          <p className="inline-flex items-center gap-2.5 text-[12px] text-[#8A8A93]">
            <span>Designed &amp; Developed by Gaviru Fernando</span>
            <span
              className="h-2 w-2 rounded-full bg-[#FF4D00] shadow-[0_0_10px_#FF4D00]"
              aria-hidden="true"
            />
          </p>
        </div>
      </div>
    </footer>
  )
}
