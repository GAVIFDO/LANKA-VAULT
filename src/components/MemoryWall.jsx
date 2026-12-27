import { AnimatePresence, motion } from 'framer-motion'
import { Bookmark, Heart, MapPin, Plus, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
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
      className="relative scroll-mt-20 border-t border-[#D8CEBD] bg-[#ECE4D4] px-5 py-20 text-[#231F1A] sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              Volume IV / Community Oral Archive
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.35rem,4.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
              Community <span className="italic text-[#A84A2F]">Memory Wall</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenSaved}
            className="inline-flex w-fit items-center gap-2.5 border border-[#231F1A] bg-[#F5F0E6] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#231F1A] transition-colors hover:bg-[#1D1A16] hover:text-[#F5F0E6]"
          >
            <Bookmark className={`h-3.5 w-3.5 ${savedCount > 0 ? 'fill-[#A84A2F] text-[#A84A2F]' : ''}`} />
            <span>Saved Collection ({savedCount})</span>
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
          <form
            onSubmit={handleSubmit}
            className="h-fit border border-[#D8CEBD] bg-[#F5F0E6] p-6 sm:p-7"
          >
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              Contribute an Entry
            </p>
            <h3 className="font-display mt-1.5 text-2xl font-medium text-[#231F1A]">
              Preserve a Memory
            </h3>

            <div className="mt-6 space-y-4">
              <div>
                <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6255]">
                  Your Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Kavindi Silva"
                  className="w-full border border-[#D8CEBD] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#231F1A] placeholder:text-[#6B6255]/55 focus:border-[#A84A2F] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6255]">
                    District
                  </label>
                  <input
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Kandy"
                    className="w-full border border-[#D8CEBD] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#231F1A] placeholder:text-[#6B6255]/55 focus:border-[#A84A2F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6255]">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-[#D8CEBD] bg-[#F5F0E6] px-3 py-2.5 text-sm text-[#231F1A] focus:border-[#A84A2F] focus:outline-none"
                  >
                    <option value="Family Memory">Family Memory</option>
                    <option value="Folklore">Folklore</option>
                    <option value="Craft Guild">Craft Guild</option>
                    <option value="Festival">Festival</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6255]">
                  Memory or Folklore Note
                </label>
                <textarea
                  required
                  rows={4}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Share a short family ritual, village proverb, or memory passed down at home..."
                  className="w-full resize-none border border-[#D8CEBD] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#231F1A] placeholder:text-[#6B6255]/55 focus:border-[#A84A2F] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#1D1A16] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F0E6] transition-colors hover:bg-[#A84A2F]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add to Memory Wall</span>
              </button>

              <AnimatePresence>
                {submittedNotice && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="font-mono-tech text-center text-[10px] uppercase tracking-[0.16em] text-[#A84A2F]"
                  >
                    Memory archived locally
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>

          <div>
            <div
              className="mb-6 flex flex-wrap items-center gap-6 border-b border-[#C9BBA4]"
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
                    className={`relative pb-3 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                      isActive ? 'text-[#231F1A]' : 'text-[#6B6255] hover:text-[#231F1A]'
                    }`}
                  >
                    {cat}
                    {isActive && (
                      <motion.span
                        layoutId="memory-filter-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                      />
                    )}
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
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col justify-between border border-[#D8CEBD] bg-[#F5F0E6] p-6"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                          <span className="text-[#9A7B4F]">{entry.category}</span>
                          <span className="text-[#6B6255]">{entry.createdAt}</span>
                        </div>
                        <p className="font-serif-editorial mt-4 text-[21px] leading-[1.45] text-[#231F1A]">
                          “{entry.text}”
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#D8CEBD] pt-4">
                        <div>
                          <p className="text-sm font-medium text-[#231F1A]">{entry.name}</p>
                          <p className="font-mono-tech mt-0.5 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[#6B6255]">
                            <MapPin className="h-3 w-3 text-[#9A7B4F]" />
                            {entry.district}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleVote(entry.id)}
                            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] transition-colors ${
                              hasVoted
                                ? 'border-[#A84A2F] bg-[#A84A2F]/10 text-[#A84A2F]'
                                : 'border-[#D8CEBD] text-[#6B6255] hover:border-[#231F1A] hover:text-[#231F1A]'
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
                              className="inline-flex h-7 w-7 items-center justify-center border border-[#D8CEBD] text-[#6B6255] transition-colors hover:border-[#A84A2F] hover:text-[#A84A2F]"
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
