import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Bookmark, CheckCircle2, Trash2, X } from 'lucide-react'
import { useState } from 'react'

export function SavedDrawer({ open, onClose, savedPillars, onRemove, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          <motion.button
            type="button"
            aria-label="Close saved items drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="smoked-glass-elevated relative z-10 flex h-full w-full max-w-md flex-col border-y-0 border-r-0 p-6"
          >
            <div className="flex items-start justify-between border-b border-white/[0.08] pb-5">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#D4A15A]">
                  Bookmarked Artifacts · {savedPillars.length}
                </p>
                <h2 className="font-display mt-1.5 text-xl font-semibold text-[#F4F4F5]">
                  Saved Collection
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="smoked-glass inline-flex h-9 w-9 items-center justify-center rounded-full text-[#8A8A93] transition hover:text-[#F4F4F5]"
                aria-label="Close drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex-1 space-y-3 overflow-y-auto pr-1">
              {savedPillars.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.1] bg-white/[0.015] px-6 py-14 text-center">
                  <Bookmark className="h-7 w-7 text-[#8A8A93]/70" />
                  <p className="font-display mt-4 text-base font-medium text-[#F4F4F5]">
                    Your vault is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#8A8A93]">
                    Bookmark archive pillars below to assemble a curated reading list.
                  </p>
                </div>
              ) : (
                savedPillars.map((item) => (
                  <div
                    key={item.id}
                    className="smoked-glass rounded-2xl p-4 transition hover:border-[#FF4D00]/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#D4A15A]">
                        {item.catalogId}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#8A8A93] transition hover:bg-white/[0.06] hover:text-[#FF4D00]"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <h3 className="font-display mt-1.5 text-base font-medium text-[#F4F4F5]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#8A8A93]">
                      {item.subtitle}
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-3">
                      <span className="font-mono-tech text-[10px] text-[#D4A15A]/85">
                        {item.coordinates}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClose()
                          onNavigate(item.targetSection || item.id)
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#F4F4F5] transition hover:text-[#FF4D00]"
                      >
                        View
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

export function SubmitStoryModal({ open, onClose }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Monument')
  const [region, setRegion] = useState('')
  const [notes, setNotes] = useState('')
  const [receipt, setReceipt] = useState('')

  const resetAndClose = () => {
    setReceipt('')
    setTitle('')
    setRegion('')
    setNotes('')
    onClose()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !notes.trim()) return
    const code = Math.floor(1000 + Math.random() * 9000)
    setReceipt(`LV-SUB-${code}`)
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
          <motion.button
            type="button"
            aria-label="Close submit story modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/72 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="smoked-glass-elevated relative z-10 w-full max-w-lg rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#D4A15A]">
                  Community Field Submission
                </p>
                <h2 className="font-display mt-1.5 text-2xl font-semibold text-[#F4F4F5]">
                  Submit a Story
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="smoked-glass inline-flex h-9 w-9 items-center justify-center rounded-full text-[#8A8A93] transition hover:text-[#F4F4F5]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {receipt ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#FF4D00]" />
                <h3 className="font-display mt-4 text-xl font-semibold text-[#F4F4F5]">
                  Dossier Logged for Review
                </h3>
                <p className="mt-2 text-sm text-[#8A8A93]">
                  Your oral history draft has been staged for curator verification.
                </p>
                <p className="font-mono-tech mt-4 inline-block rounded-full border border-[#D4A15A]/40 bg-[#D4A15A]/10 px-4 py-1.5 text-xs tracking-[0.22em] text-[#D4A15A]">
                  {receipt}
                </p>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="rounded-full border border-white/[0.14] bg-white/[0.06] px-6 py-2.5 text-sm font-medium text-[#F4F4F5] transition hover:border-[#FF4D00]/60"
                  >
                    Return to Archive
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#8A8A93]">
                    Artifact or Story Title
                  </label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Ambalangoda Kolam Carving Lineage"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#0A0A0B]/70 px-4 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#8A8A93]/55 focus:border-[#FF4D00]/60 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#8A8A93]">
                      Collection
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.1] bg-[#0A0A0B]/90 px-4 py-2.5 text-sm text-[#F4F4F5] focus:border-[#FF4D00]/60 focus:outline-none"
                    >
                      <option value="Monument">Historic Monument</option>
                      <option value="Craft">Traditional Craft</option>
                      <option value="Folklore">Folklore & Oral Verse</option>
                      <option value="Festival">Festival & Ritual</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#8A8A93]">
                      Province or Coordinates
                    </label>
                    <input
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      placeholder="Central Province"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#0A0A0B]/70 px-4 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#8A8A93]/55 focus:border-[#FF4D00]/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#8A8A93]">
                    Archival Notes
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share provenance, family oral history, materials, or historical dates..."
                    className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#0A0A0B]/70 px-4 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#8A8A93]/55 focus:border-[#FF4D00]/60 focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="rounded-full px-4 py-2 text-xs font-medium text-[#8A8A93] transition hover:text-[#F4F4F5]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full border border-[#FF4D00]/70 bg-[#FF4D00]/22 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_24px_rgba(255,77,0,0.28)] transition hover:bg-[#FF4D00]/35"
                  >
                    Stage Dossier
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
