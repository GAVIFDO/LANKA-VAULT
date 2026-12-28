import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Compass, CornerDownLeft, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CRAFTS } from '../data/crafts'
import { CHRONICLES, fmtCoords, MAP_SITES } from '../data/sites'
import { ERAS } from '../data/timeline'
import { useOverlay } from '../hooks/useOverlay'

const QUICK_TERMS = ['Sigiriya', 'Kaduru', 'Kandy', 'Polonnaruwa', 'Beeralu']

function buildIndex() {
  const chronicleEntries = CHRONICLES.map((item) => ({
    uid: `chronicle:${item.id}`,
    kind: 'chronicle',
    badge: 'Chronicle',
    title: item.title,
    subtitle: item.subtitle,
    meta: `${item.era} · ${item.district}`,
    catalogId: item.catalogId,
    targetId: item.id,
    searchText: [
      item.title,
      item.subtitle,
      item.era,
      item.district,
      item.catalogId,
      item.coordinates,
      item.historicContext,
      item.preservationNotes,
    ]
      .join(' ')
      .toLowerCase(),
  }))

  const craftEntries = CRAFTS.map((item) => ({
    uid: `craft:${item.id}`,
    kind: 'craft',
    badge: item.category === 'Folklore' ? 'Folklore' : 'Craft',
    title: item.title,
    subtitle: item.subtitle,
    meta: `${item.era} · ${item.district}`,
    catalogId: item.catalogId,
    targetId: item.id,
    searchText: [
      item.title,
      item.subtitle,
      item.category,
      item.filters.join(' '),
      item.era,
      item.district,
      item.catalogId,
      item.status,
      item.history,
      ...item.steps.map((s) => `${s.title} ${s.detail}`),
    ]
      .join(' ')
      .toLowerCase(),
  }))

  const mapEntries = MAP_SITES.map((item) => ({
    uid: `map:${item.id}`,
    kind: 'map',
    badge: 'Atlas Site',
    title: item.name,
    subtitle: item.summary,
    meta: `${item.era} · ${fmtCoords(item.lat, item.lng)}`,
    catalogId: item.catalogId,
    targetId: item.id,
    searchText: [
      item.name,
      item.shortName,
      item.type,
      item.era,
      item.district,
      item.catalogId,
      item.summary,
    ]
      .join(' ')
      .toLowerCase(),
  }))

  const eraEntries = ERAS.map((item) => ({
    uid: `era:${item.id}`,
    kind: 'era',
    badge: 'Timeline Era',
    title: item.label,
    subtitle: item.summary,
    meta: `${item.span} · ${item.capital}`,
    catalogId: item.catalogId,
    targetId: item.id,
    searchText: [
      item.label,
      item.span,
      item.capital,
      item.region,
      item.catalogId,
      item.summary,
      item.monuments.join(' '),
      item.breakthroughs.join(' '),
    ]
      .join(' ')
      .toLowerCase(),
  }))

  return [...chronicleEntries, ...craftEntries, ...mapEntries, ...eraEntries]
}

const SEARCH_INDEX = buildIndex()

function SearchDialog({ onClose, onPick }) {
  const inputRef = useRef(null)
  const itemRefs = useRef({})
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)

  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (terms.length === 0) return SEARCH_INDEX.slice(0, 10)
    return SEARCH_INDEX.filter((entry) => terms.every((t) => entry.searchText.includes(t)))
  }, [query])

  const clampedIdx = results.length === 0 ? -1 : Math.min(activeIdx, results.length - 1)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus())
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (clampedIdx < 0) return
    const current = results[clampedIdx]
    const el = current ? itemRefs.current[current.uid] : null
    el?.scrollIntoView({ block: 'nearest' })
  }, [clampedIdx, results])

  const choose = (entry) => {
    onClose()
    onPick(entry)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (results.length > 0) setActiveIdx((prev) => (prev + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (results.length > 0) setActiveIdx((prev) => (prev - 1 + results.length) % results.length)
    } else if (e.key === 'Enter' && clampedIdx >= 0 && results[clampedIdx]) {
      e.preventDefault()
      choose(results[clampedIdx])
    }
  }

  const activeUid = clampedIdx >= 0 && results[clampedIdx] ? `search-opt-${results[clampedIdx].uid}` : undefined

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="vault-card relative z-10 flex max-h-[82svh] w-full max-w-2xl flex-col overflow-hidden text-[#231F1A]"
      onKeyDown={onKeyDown}
    >
      <div className="vault-rule flex items-center gap-3 border-b bg-[#F5F0E6] px-5 py-4">
        <Search className="h-4 w-4 shrink-0 text-[#7C6037]" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActiveIdx(0)
          }}
          placeholder="Search monuments, crafts, folklore, eras, or districts..."
          aria-label="Search archive catalog"
          role="combobox"
          aria-expanded="true"
          aria-controls="vault-search-listbox"
          aria-activedescendant={activeUid}
          className="w-full bg-transparent text-[15px] text-[#231F1A] placeholder:text-[#6B6255]/75 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setActiveIdx(0)
              inputRef.current?.focus()
            }}
            className="font-mono-tech shrink-0 text-[9.5px] uppercase tracking-[0.16em] text-[#6B6255] transition-colors hover:text-[#A84A2F]"
          >
            Clear
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          className="vault-icon-btn h-8 w-8 shrink-0"
          aria-label="Close search"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="vault-rule flex flex-wrap items-center justify-between gap-2 border-b bg-[#ECE4D4]/55 px-5 py-2.5">
        <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[#7C6037]">
          {query.trim()
            ? `${results.length} ${results.length === 1 ? 'Match' : 'Matches'}`
            : `Showing 10 of ${SEARCH_INDEX.length} Indexed Entries`}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term)
                setActiveIdx(0)
                inputRef.current?.focus()
              }}
              className="font-mono-tech border border-[#D8CEBD] bg-[#F5F0E6] px-2 py-0.5 text-[9.5px] uppercase tracking-[0.12em] text-[#6B6255] transition-colors hover:border-[#A84A2F] hover:text-[#A84A2F]"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      <div
        id="vault-search-listbox"
        role="listbox"
        aria-label="Archive search results"
        className="flex-1 divide-y divide-[#D8CEBD] overflow-y-auto"
      >
        {results.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <Compass className="mx-auto h-6 w-6 text-[#9A7B4F]" aria-hidden="true" />
            <p className="font-display mt-3 text-2xl font-normal text-[#231F1A]">
              No catalog entries matched “{query.trim()}”
            </p>
            <p className="mt-1.5 text-[13.5px] text-[#6B6255]">
              Try a site, craft, material, district, or historical period such as Sigiriya,
              kaduru, Kandy, or Galle.
            </p>
          </div>
        ) : (
          results.map((entry, idx) => {
            const active = idx === clampedIdx
            return (
              <button
                key={entry.uid}
                id={`search-opt-${entry.uid}`}
                ref={(el) => {
                  itemRefs.current[entry.uid] = el
                }}
                type="button"
                role="option"
                aria-selected={active}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => choose(entry)}
                className={`group relative flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors ${
                  active ? 'bg-[#ECE4D4]/85' : 'bg-[#F5F0E6] hover:bg-[#ECE4D4]/60'
                }`}
              >
                {active && (
                  <span
                    className="absolute bottom-0 left-0 top-0 w-[2px] bg-[#A84A2F]"
                    aria-hidden="true"
                  />
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono-tech text-[9.5px] uppercase tracking-[0.16em]">
                    <span className={active ? 'text-[#A84A2F]' : 'text-[#7C6037]'}>
                      {entry.badge}
                    </span>
                    <span className="text-[#D8CEBD]">|</span>
                    <span className="text-[#6B6255]">{entry.meta}</span>
                  </div>
                  <p className="font-display mt-1 text-[23px] font-medium leading-[1.15] text-[#231F1A]">
                    {entry.title}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[13px] text-[#6B6255]">{entry.subtitle}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2 pt-2">
                  <span className="font-mono-tech hidden text-[9.5px] uppercase tracking-[0.14em] text-[#7C6037] sm:inline">
                    {entry.catalogId}
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform ${
                      active ? 'translate-x-0.5 text-[#A84A2F]' : 'text-[#9A7B4F]'
                    }`}
                  />
                </div>
              </button>
            )
          })
        )}
      </div>

      <div className="vault-rule flex flex-wrap items-center justify-between gap-2 border-t bg-[#ECE4D4]/45 px-5 py-2.5 font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#6B6255]">
        <span className="inline-flex items-center gap-3">
          <span>↑↓ Navigate</span>
          <span className="inline-flex items-center gap-1">
            <CornerDownLeft className="h-2.5 w-2.5" /> Open
          </span>
          <span>Esc Close</span>
        </span>
        <span className="hidden text-[#7C6037] sm:inline">Ctrl+K / Cmd+K / /</span>
      </div>
    </motion.div>
  )
}

function SearchModal({ open, onClose, onPick }) {
  useOverlay(open, onClose)

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[105] flex items-start justify-center p-4 pt-[10svh] sm:p-6 sm:pt-[12svh]"
          role="dialog"
          aria-modal="true"
          aria-label="Search archive catalog"
        >
          <motion.button
            type="button"
            aria-label="Close search overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1D1A16]/72 backdrop-blur-[2px]"
          />
          <SearchDialog onClose={onClose} onPick={onPick} />
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export default SearchModal
