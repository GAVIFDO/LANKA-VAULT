import { AnimatePresence, motion } from 'framer-motion'
import { Bookmark, Heart, MapPin, Plus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MEMORY_TABS } from '../data/memories'
import { useStorage } from '../hooks/useStorage'

const isArray = (v) => Array.isArray(v)

function MemoryWall({ memories, onAdd, onDelete, savedIds, toggleSave, onOpenSaved }) {
  const [votedIds, setVotedIds] = useStorage('lanka-vault-memory-votes-v1', [], isArray)
  const [voteDeltas, setVoteDeltas] = useState({})
  const [tab, setTab] = useState('All')
  const [name, setName] = useState('')
  const [district, setDistrict] = useState('')
  const [category, setCategory] = useState('Family Memory')
  const [text, setText] = useState('')
  const [notice, setNotice] = useState(false)

  const list = useMemo(
    () => (tab === 'All' ? memories : memories.filter((item) => item.category === tab)),
    [memories, tab],
  )

  const onSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return

    const item = {
      id: `mem-user-${Date.now()}`,
      name: name.trim(),
      district: district.trim() || 'Colombo',
      category,
      text: text.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      votes: 1,
      isUser: true,
    }

    onAdd(item)
    setVotedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]))
    setName('')
    setDistrict('')
    setText('')
    setTab('All')
    setNotice(true)
    window.setTimeout(() => setNotice(false), 3200)
  }

  const toggleVote = (id) => {
    const voted = votedIds.includes(id)
    setVotedIds((prev) => (voted ? prev.filter((item) => item !== id) : [...prev, id]))
    setVoteDeltas((prev) => ({ ...prev, [id]: (prev[id] || 0) + (voted ? -1 : 1) }))
  }

  return (
    <section
      id="memories"
      className="relative scroll-mt-20 bg-[#F5F0E6] px-5 pb-20 pt-12 text-[#231F1A] sm:px-8 sm:pb-24 lg:px-12 lg:pb-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-14 flex items-center justify-center gap-5" aria-hidden="true">
          <span className="h-px flex-1 bg-[#D8CEBD]" />
          <span className="h-2.5 w-2.5 rotate-45 border border-[#9A7B4F] bg-[#F5F0E6]" />
          <span className="h-px flex-1 bg-[#D8CEBD]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="vault-label text-[10.5px]">Volume IV / Editorial Guestbook</p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,3.7rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
              Community <span className="italic text-[#A84A2F]">Memory Ledger</span>
            </h2>
          </div>

          <button type="button" onClick={onOpenSaved} className="vault-btn-outline w-fit bg-[#F5F0E6]">
            <Bookmark
              className={`h-3.5 w-3.5 ${savedIds.length > 0 ? 'fill-[#A84A2F] text-[#A84A2F]' : ''}`}
            />
            <span>Saved Collection ({savedIds.length})</span>
          </button>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="vault-rule h-fit border bg-[#ECE4D4]/65 p-6 sm:p-7"
          >
            <p className="vault-label">Inscribe an Entry</p>
            <h3 className="font-display mt-1.5 text-2xl font-medium text-[#231F1A]">
              Preserve a Memory
            </h3>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="memory-name"
                  className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6255]"
                >
                  Your Name
                </label>
                <input
                  id="memory-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Kavindi Silva"
                  className="vault-input"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <label
                    htmlFor="memory-district"
                    className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6255]"
                  >
                    District
                  </label>
                  <input
                    id="memory-district"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Kandy"
                    className="vault-input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="memory-category"
                    className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6255]"
                  >
                    Category
                  </label>
                  <select
                    id="memory-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="vault-input"
                  >
                    <option value="Family Memory">Family Memory</option>
                    <option value="Folklore">Folklore</option>
                    <option value="Craft Guild">Craft Guild</option>
                    <option value="Festival">Festival</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="memory-text"
                  className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6255]"
                >
                  Memory or Folklore Note
                </label>
                <textarea
                  id="memory-text"
                  required
                  rows={4}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Share a short family ritual, village proverb, or memory passed down at home..."
                  className="vault-input resize-none"
                />
              </div>

              <button type="submit" className="vault-btn w-full py-3">
                <Plus className="h-3.5 w-3.5" />
                <span>Add to Ledger</span>
              </button>

              <AnimatePresence>
                {notice && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="font-mono-tech text-center text-[10px] uppercase tracking-[0.16em] text-[#A84A2F]"
                  >
                    Entry recorded locally
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.form>

          <div>
            <div
              className="vault-rule mb-7 flex flex-wrap items-center gap-6 border-b"
              role="tablist"
              aria-label="Filter community memories"
            >
              {MEMORY_TABS.map((cat) => {
                const active = tab === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(cat)}
                    className={`vault-tab ${active ? 'is-active' : ''}`}
                  >
                    {cat}
                    {active && (
                      <motion.span
                        layoutId="memory-ledger-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <motion.div
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              <AnimatePresence mode="popLayout">
                {list.map((item) => {
                  const voted = votedIds.includes(item.id)
                  const saved = savedIds.includes(item.id)
                  const votes = Math.max(0, item.votes + (voteDeltas[item.id] || 0))
                  return (
                    <motion.article
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25 }}
                      className="vault-rule flex flex-col justify-between border bg-[#ECE4D4]/38 p-6"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                          <span className="text-[#7C6037]">{item.category}</span>
                          <span className="text-[#6B6255]">{item.createdAt}</span>
                        </div>
                        <p className="font-serif-editorial mt-4 text-[21px] italic leading-[1.48] text-[#231F1A]">
                          “{item.text}”
                        </p>
                      </div>

                      <div className="vault-rule mt-6 flex items-center justify-between gap-3 border-t pt-4">
                        <div>
                          <p className="text-sm font-medium text-[#231F1A]">{item.name}</p>
                          <p className="font-mono-tech mt-0.5 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[#6B6255]">
                            <MapPin className="h-3 w-3 text-[#9A7B4F]" />
                            {item.district}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleVote(item.id)}
                            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] transition-colors ${
                              voted
                                ? 'border-[#A84A2F] bg-[#A84A2F]/10 text-[#A84A2F]'
                                : 'border-[#D8CEBD] text-[#6B6255] hover:border-[#231F1A] hover:text-[#231F1A]'
                            }`}
                            aria-label={`Upvote memory by ${item.name}`}
                          >
                            <Heart className={`h-3 w-3 ${voted ? 'fill-current' : ''}`} />
                            <span className="font-mono-tech text-[10px]">{votes}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleSave(item.id)}
                            className={`h-7 w-7 ${
                              saved
                                ? 'inline-flex items-center justify-center border border-[#A84A2F] bg-[#A84A2F]/10 text-[#A84A2F]'
                                : 'vault-icon-btn'
                            }`}
                            aria-label={
                              saved
                                ? `Remove memory by ${item.name} from saved collection`
                                : `Bookmark memory by ${item.name}`
                            }
                          >
                            <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                          </button>

                          {item.isUser && (
                            <button
                              type="button"
                              onClick={() => onDelete(item.id)}
                              className="vault-icon-btn h-7 w-7 hover:border-[#A84A2F] hover:text-[#A84A2F]"
                              aria-label={`Delete memory by ${item.name}`}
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

export default MemoryWall
