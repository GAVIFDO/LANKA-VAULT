import { ArrowUp, Check, Copy } from 'lucide-react'
import { useState } from 'react'

const FOOTER_LINKS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'archive', label: 'Archive', href: '#archive' },
  { id: 'chronicles', label: 'Chronicles', href: '#chronicles' },
  { id: 'crafts', label: 'Crafts', href: '#crafts' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'memories', label: 'Memory Ledger', href: '#memories' },
]

const EMAIL_ADDRESS = 'imgavirufdo@gmail.com'
const EMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=imgavirufdo@gmail.com&su=LANKA%20VAULT%20Heritage%20Project'
const WHATSAPP_URL = 'https://wa.me/94719537757'
const INSTAGRAM_URL = 'https://www.instagram.com/gaviya_fdo/'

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
    <footer className="border-t border-[#C9A875]/45 bg-[#1D1A16] text-[#F5F0E6]">
      <div className="mx-auto max-w-[1380px] px-5 pb-9 pt-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div>
            <p className="font-display text-3xl font-medium uppercase tracking-[0.22em] text-[#F5F0E6]">
              Lanka Vault
            </p>
            <p className="font-serif-editorial mt-3 max-w-md text-xl italic text-[#D8CEBD]/80">
              Preserving Sri Lanka&apos;s built and living heritage.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[12px] tracking-[0.12em]">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#D8CEBD]/35 pb-0.5 uppercase text-[#F5F0E6] transition-colors hover:border-[#C9A875] hover:text-[#C9A875]"
              >
                WhatsApp
              </a>

              <span className="inline-flex items-center gap-2.5">
                <a
                  href={EMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-[#D8CEBD]/35 pb-0.5 uppercase text-[#F5F0E6] transition-colors hover:border-[#C9A875] hover:text-[#C9A875]"
                >
                  Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`font-mono-tech inline-flex items-center gap-1 border px-2 py-0.5 text-[9.5px] uppercase tracking-[0.14em] transition-colors ${
                    copied
                      ? 'border-[#8FAE92]/60 text-[#A9C4AB]'
                      : 'border-[#D8CEBD]/25 text-[#D8CEBD]/75 hover:border-[#C9A875] hover:text-[#F5F0E6]'
                  }`}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-2.5 w-2.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-2.5 w-2.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </span>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#D8CEBD]/35 pb-0.5 uppercase text-[#F5F0E6] transition-colors hover:border-[#C9A875] hover:text-[#C9A875]"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-7 lg:items-end">
            <div className="w-full lg:text-right">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C9A875]">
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
              className="group inline-flex items-center gap-2.5 border border-[#D8CEBD]/35 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:border-[#F5F0E6] hover:bg-[#F5F0E6] hover:text-[#1D1A16]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#D8CEBD]/20 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#D8CEBD]/75">
            © 2026 LANKA VAULT
          </p>
          <p className="text-[12px] text-[#D8CEBD]/80">
            Designed &amp; Developed by Gaviru Fernando
          </p>
        </div>
      </div>
    </footer>
  )
}
