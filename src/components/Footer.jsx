import { ArrowUp, Check, Copy, Mail, MessageCircle } from 'lucide-react'
import { useState } from 'react'

const FOOTER_LINKS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'archive', label: 'Archive', href: '#archive' },
  { id: 'chronicles', label: 'Chronicles', href: '#chronicles' },
  { id: 'crafts', label: 'Crafts', href: '#crafts' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'memories', label: 'Memory Wall', href: '#memories' },
]

const EMAIL_ADDRESS = 'imgavirufdo@gmail.com'
const EMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=imgavirufdo@gmail.com&su=LANKA%20VAULT%20Heritage%20Project'
const WHATSAPP_URL = 'https://wa.me/94719537757'
const INSTAGRAM_URL = 'https://www.instagram.com/gaviya_fdo/'

function FooterArchMark() {
  return (
    <svg
      width="26"
      height="28"
      viewBox="0 0 24 26"
      fill="none"
      className="shrink-0"
      aria-hidden="true"
    >
      <path
        d="M3 24V12C3 6.5 7 3 12 2C17 3 21 6.5 21 12V24"
        stroke="#F5F0E6"
        strokeWidth="1.25"
      />
      <path
        d="M8 24V14.5C8 10.8 9.8 8.4 12 7.6C14.2 8.4 16 10.8 16 14.5V24"
        stroke="#A84A2F"
        strokeWidth="1.15"
      />
      <line x1="1" y1="24" x2="23" y2="24" stroke="#F5F0E6" strokeWidth="1.25" />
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
    <footer className="border-t border-[#D8CEBD]/20 bg-[#1D1A16] text-[#F5F0E6]">
      <div className="mx-auto max-w-[1380px] px-5 pb-8 pt-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div>
            <div className="flex items-center gap-3.5">
              <FooterArchMark />
              <div>
                <p className="font-display text-2xl font-medium uppercase tracking-[0.22em] text-[#F5F0E6]">
                  Lanka Vault
                </p>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4B88E]/80">
                  07.8731° N, 80.7718° E · Architectural Monograph
                </p>
              </div>
            </div>

            <p className="font-serif-editorial mt-5 max-w-md text-xl italic text-[#D8CEBD]/85">
              Keeping Lanka&apos;s stories alive for the next generation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#D8CEBD]/25 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:border-[#A84A2F] hover:text-[#D4B88E]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#A84A2F]" />
                <span>WhatsApp</span>
              </a>

              <div className="inline-flex items-center border border-[#D8CEBD]/25">
                <a
                  href={EMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:text-[#D4B88E]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D4B88E]" />
                  <span>Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`font-mono-tech inline-flex items-center gap-1.5 border-l border-[#D8CEBD]/25 px-3 py-2 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    copied
                      ? 'bg-[#4E6B52]/25 text-[#B7D4BA]'
                      : 'text-[#D8CEBD]/75 hover:bg-[#F5F0E6]/10 hover:text-[#F5F0E6]'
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
                className="inline-flex items-center gap-2 border border-[#D8CEBD]/25 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:border-[#D4B88E] hover:text-[#D4B88E]"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D4B88E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="#D4B88E" stroke="none" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-7 lg:items-end">
            <div className="w-full lg:text-right">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4B88E]">
                Contents
              </p>
              <nav
                className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 lg:justify-end"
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
                    className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D8CEBD]/75 transition-colors hover:text-[#F5F0E6]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex items-center gap-2.5 border border-[#D8CEBD]/30 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:border-[#F5F0E6] hover:bg-[#F5F0E6] hover:text-[#1D1A16]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#D8CEBD]/20 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#D8CEBD]/70">
            © 2026 LANKA VAULT.
          </p>
          <p className="inline-flex items-center gap-2.5 text-[12px] text-[#D8CEBD]/80">
            <span>Designed &amp; Developed by Gaviru Fernando</span>
            <span className="h-2 w-2 rounded-full bg-[#A84A2F]" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  )
}
