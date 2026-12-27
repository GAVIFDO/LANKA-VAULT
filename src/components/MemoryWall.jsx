import { AnimatePresence, motion } from 'framer-motion'
import { Bookmark, Heart, MapPin, Plus, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { MEMORY_CATEGORIES, SEED_MEMORIES } from '../data/archiveData'

const MEMORIES_STORAGE_KEY = 'lanka-vault-memories-v1'
const VOTED_STORAGE_KEY = 'lanka-vault-memory-votes-v1'

function loadMemories() {
  try {
    const raw = window.localStorage.getItem(MEMORIES_STORAGE_KEY)
    if (!raw) return SEED_MEMORIES
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_MEMORIES
  } catch {
    return SEED_MEMORIES
  }
}

function saveMemories(entries) {
  try {
    window.localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(entries))
  } catch {
    return
  }
}

function loadVotedIds() {
  try {
    const raw = window.localStorage.getItem(VOTED_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveVotedIds(ids) {
  try {
    window.localStorage.setItem(VOTED_STORAGE_KEY, JSON.stringify(ids))
  } catch {
    return
  }
}

export default function MemoryWall({ savedCount, onOpenSaved }) {
  const sectionRef = useRef(null)
  const [memories, setMemories] = useState(loadMemories)
  const [votedIds, setVotedIds] = useState(loadVotedIds)
  const [activeCategory, setActiveCategory] = useState('All')
  const [name, setName] = useState('')
  const [district, setDistrict] = useState('')
  const [category, setCategory] = useState('Family Memory')
  const [text, setText] = useState('')
  const [submittedNotice, setSubmittedNotice] = useState(false)

  useEffect(() => {
    saveMemories(memories)
  }, [memories])

  useEffect(() => {
    saveVotedIds(votedIds)
  }, [votedIds])

  const filteredMemories = useMemo(() => {
    if (activeCategory === 'All') return memories
    return memories.filter((item) => item.category === activeCategory)
  }, [memories, activeCategory])

  const handlePrismMove = (e) => {
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left))
    el.style.setProperty('--prism-x', `${x}px`)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return

    const newEntry = {
      id: `mem-user-${Date.now()}`,
      name: name.trim(),
      district: district.trim() || 'Colombo',
      category,
      text: text.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      votes: 1,
      isUser: true,
    }

    setMemories((prev) => [newEntry, ...prev])
    setVotedIds((prev) => (prev.includes(newEntry.id) ? prev : [...prev, newEntry.id]))
    setName('')
    setDistrict('')
    setText('')
    setActiveCategory('All')
    setSubmittedNotice(true)
    window.setTimeout(() => setSubmittedNotice(false), 3200)
  }

  const handleVote = (id) => {
    const alreadyVoted = votedIds.includes(id)
    setVotedIds((prev) =>
      alreadyVoted ? prev.filter((item) => item !== id) : [...prev, id],
    )
    setMemories((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? { ...entry, votes: Math.max(0, entry.votes + (alreadyVoted ? -1 : 1)) }
          : entry,
      ),
    )
  }

  const handleDelete = (id) => {
    setMemories((prev) => prev.filter((entry) => entry.id !== id))
    setVotedIds((prev) => prev.filter((item) => item !== id))
  }

  return (
    <section
      id="memories"
      ref={sectionRef}
      onPointerMove={handlePrismMove}
      style={{ '--prism-x': '50%' }}
      className="relative z-10 scroll-mt-24 px-4 pb-28 pt-20 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute left-0 right-0 top-0" aria-hidden="true">
        <div className="h-px w-full bg-white/[0.08]" />
        <div
          className="absolute left-0 right-0 top-0 h-px"
          style={{
            background:
              'radial-gradient(240px 2px at var(--prism-x) 50%, rgba(255,212,138,0.95) 0%, rgba(255,77,0,0.92) 38%, rgba(255,77,0,0) 100%)',
          }}
        />
        <div
          className="absolute left-0 right-0 -top-6 h-12"
          style={{
            background:
              'radial-gradient(220px 24px at var(--prism-x) 50%, rgba(255,77,0,0.22) 0%, rgba(212,161,90,0.08) 42%, transparent 72%)',
          }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ x: [22, -26, 22], y: [-14, 24, -14] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[10%] top-[24%] h-[420px] w-[420px] rounded-full blur-[135px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,77,0,0.14) 0%, rgba(212,161,90,0.05) 48%, transparent 72%)',
          }}
        />
        <motion.div
          animate={{ x: [-18, 22, -18], y: [18, -16, 18] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[10%] right-[6%] h-[440px] w-[440px] rounded-full blur-[140px]"
          style={{
            background:
              'radial-gradient(circle, rgba(212,161,90,0.15) 0%, rgba(255,77,0,0.06) 46%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#D4A15A]">
              Community Oral Archive · Local Vault Persistence
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F4F4F5]">
              Community Memory Wall
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenSaved}
            className="smoked-glass inline-flex w-fit items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-medium text-[#F4F4F5] transition hover:border-[#FF4D00]/55"
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${
                savedCount > 0 ? 'fill-[#FF4D00] text-[#FF4D00]' : 'text-[#D4A15A]'
              }`}
            />
            <span>Saved Collection</span>
            <span className="font-mono-tech inline-flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#D4A15A]/20 px-1.5 text-[10px] text-[#D4A15A]">
              {savedCount}
            </span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
          <form
            onSubmit={handleSubmit}
            className="smoked-glass h-fit rounded-[26px] p-6"
          >
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#D4A15A]">
              Contribute an Entry
            </p>
            <h3 className="font-display mt-1.5 text-xl font-semibold text-[#F4F4F5]">
              Preserve a Memory
            </h3>

            <div className="mt-5 space-y-4">
              <div>
                <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
                  Your Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Kavindi Silva"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0A0A0B]/75 px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#8A8A93]/55 focus:border-[#FF4D00]/65 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
                    District
                  </label>
                  <input
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Kandy"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#0A0A0B]/75 px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#8A8A93]/55 focus:border-[#FF4D00]/65 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-white/[0.1] bg-[#0A0A0B]/90 px-3 py-2.5 text-sm text-[#F4F4F5] focus:border-[#FF4D00]/65 focus:outline-none"
                  >
                    <option value="Family Memory">Family Memory</option>
                    <option value="Folklore">Folklore</option>
                    <option value="Craft Guild">Craft Guild</option>
                    <option value="Festival">Festival</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
                  Memory or Folklore Note
                </label>
                <textarea
                  required
                  rows={4}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Share a short family ritual, village proverb, or memory passed down at home..."
                  className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#0A0A0B]/75 px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#8A8A93]/55 focus:border-[#FF4D00]/65 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FF4D00]/65 bg-[#FF4D00]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F4F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_24px_rgba(255,77,0,0.2)] transition hover:bg-[#FF4D00]/32"
              >
                <Plus className="h-3.5 w-3.5 text-[#FF8C42]" />
                <span>Add to Memory Wall</span>
              </button>

              <AnimatePresence>
                {submittedNotice && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="font-mono-tech text-center text-[10px] uppercase tracking-[0.18em] text-[#D4A15A]"
                  >
                    Memory archived locally
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>

          <div>
            <div
              className="mb-6 flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-1.5 backdrop-blur-xl sm:w-fit sm:rounded-full"
              role="tablist"
              aria-label="Filter community memories"
            >
              {MEMORY_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                      isActive ? 'text-[#F4F4F5]' : 'text-[#8A8A93] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="memory-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full border border-[#FF4D00]/45 bg-[#FF4D00]/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                      />
                    )}
                    {cat}
                  </button>
                )
              })}
            </div>

            <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filteredMemories.map((entry) => {
                  const hasVoted = votedIds.includes(entry.id)
                  return (
                    <motion.article
                      layout
                      key={entry.id}
                      initial={{ opacity: 0, scale: 0.96, y: 14 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 8 }}
                      transition={{ duration: 0.28 }}
                      className="smoked-glass flex flex-col justify-between rounded-[22px] p-5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-mono-tech rounded-full border border-[#D4A15A]/35 bg-[#D4A15A]/10 px-2.5 py-0.5 text-[9.5px] uppercase tracking-[0.14em] text-[#D4A15A]">
                            {entry.category}
                          </span>
                          <span className="font-mono-tech text-[10px] text-[#8A8A93]">
                            {entry.createdAt}
                          </span>
                        </div>
                        <p className="mt-4 text-[14px] leading-relaxed text-[#F4F4F5]/86">
                          “{entry.text}”
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
                        <div>
                          <p className="font-display text-sm font-semibold text-[#F4F4F5]">
                            {entry.name}
                          </p>
                          <p className="font-mono-tech mt-0.5 inline-flex items-center gap-1 text-[10px] text-[#D4A15A]/85">
                            <MapPin className="h-3 w-3 text-[#FF4D00]" />
                            {entry.district}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleVote(entry.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                              hasVoted
                                ? 'border-[#FF4D00]/60 bg-[#FF4D00]/18 text-[#FF8C42]'
                                : 'border-white/[0.1] bg-white/[0.03] text-[#8A8A93] hover:border-[#D4A15A]/50 hover:text-[#F4F4F5]'
                            }`}
                            aria-label={`Upvote memory by ${entry.name}`}
                          >
                            <Heart className={`h-3 w-3 ${hasVoted ? 'fill-current' : ''}`} />
                            <span className="font-mono-tech text-[10px]">{entry.votes}</span>
                          </button>

                          {entry.isUser && (
                            <button
                              type="button"
                              onClick={() => handleDelete(entry.id)}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#8A8A93] transition hover:border-[#FF4D00]/55 hover:text-[#FF4D00]"
                              aria-label={`Delete memory by ${entry.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
