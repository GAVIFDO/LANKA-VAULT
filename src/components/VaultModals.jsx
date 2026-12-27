import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bookmark, CheckCircle2, Trash2, X } from 'lucide-react'
import { useState } from 'react'

export function SavedDrawer({ open, onClose, savedPillars, onRemove, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Collection"
        >
          <motion.button
            type="button"
            aria-label="Close saved collection drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1D1A16]/60 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D8CEBD] bg-[#F5F0E6] p-6 text-[#231F1A]"
          >
            <div className="flex items-start justify-between border-b border-[#D8CEBD] pb-5">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                  Bookmarked Artifacts · {savedPillars.length}
                </p>
                <h2 className="font-display mt-1 text-3xl font-normal text-[#231F1A]">
                  Saved Collection
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#D8CEBD] text-[#6B6255] transition-colors hover:border-[#231F1A] hover:text-[#231F1A]"
                aria-label="Close drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex-1 divide-y divide-[#D8CEBD] overflow-y-auto pr-1">
              {savedPillars.length === 0 ? (
                <div className="flex flex-col items-center justify-center border border-dashed border-[#D8CEBD] px-6 py-16 text-center">
                  <Bookmark className="h-6 w-6 text-[#9A7B4F]" />
                  <p className="font-display mt-4 text-2xl font-normal text-[#231F1A]">
                    Your collection is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#6B6255]">
                    Bookmark pillars, chronicles, or craft entries to curate a personal reading
                    list.
                  </p>
                </div>
              ) : (
                savedPillars.map((item) => (
                  <div key={item.id} className="py-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F]">
                        {item.catalogId}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="inline-flex h-7 w-7 items-center justify-center text-[#6B6255] transition-colors hover:text-[#A84A2F]"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <h3 className="font-display mt-1 text-2xl font-medium text-[#231F1A]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B6255]">{item.subtitle}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#9A7B4F]">
                        {item.coordinates}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClose()
                          onNavigate(item.targetSection || item.id)
                        }}
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#231F1A] transition-colors hover:text-[#A84A2F]"
                      >
                        <span>View</span>
                        <ArrowRight className="h-3.5 w-3.5" />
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
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Contribute a story"
        >
          <motion.button
            type="button"
            aria-label="Close contribute modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-[#1D1A16]/70 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg border border-[#D8CEBD] bg-[#F5F0E6] p-6 text-[#231F1A] sm:p-9"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D8CEBD] pb-5">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                  Field Submission
                </p>
                <h2 className="font-display mt-1 text-3xl font-normal text-[#231F1A]">
                  Contribute a Record
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#D8CEBD] text-[#6B6255] transition-colors hover:border-[#231F1A] hover:text-[#231F1A]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {receipt ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#3B543E]" />
                <h3 className="font-display mt-4 text-3xl font-normal text-[#231F1A]">
                  Record Logged for Review
                </h3>
                <p className="mt-2 text-sm text-[#6B6255]">
                  Your oral history draft has been staged for archival verification.
                </p>
                <p className="font-mono-tech mt-5 inline-block border border-[#9A7B4F]/45 bg-[#ECE4D4] px-4 py-1.5 text-xs tracking-[0.2em] text-[#231F1A]">
                  {receipt}
                </p>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="bg-[#1D1A16] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F0E6] transition-colors hover:bg-[#A84A2F]"
                  >
                    Return to Archive
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-[#6B6255]">
                    Artifact or Story Title
                  </label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ambalangoda Kolam Carving Lineage"
                    className="w-full border border-[#D8CEBD] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#231F1A] placeholder:text-[#6B6255]/55 focus:border-[#A84A2F] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-[#6B6255]">
                      Collection
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full border border-[#D8CEBD] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#231F1A] focus:border-[#A84A2F] focus:outline-none"
                    >
                      <option value="Monument">Historic Monument</option>
                      <option value="Craft">Traditional Craft</option>
                      <option value="Folklore">Folklore &amp; Oral Verse</option>
                      <option value="Festival">Festival &amp; Ritual</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-[#6B6255]">
                      Province or Coordinates
                    </label>
                    <input
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      placeholder="Central Province"
                      className="w-full border border-[#D8CEBD] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#231F1A] placeholder:text-[#6B6255]/55 focus:border-[#A84A2F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-[#6B6255]">
                    Archival Notes
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share provenance, family oral history, materials, or historical dates..."
                    className="w-full resize-none border border-[#D8CEBD] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#231F1A] placeholder:text-[#6B6255]/55 focus:border-[#A84A2F] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-4 pt-2">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#6B6255] transition-colors hover:text-[#231F1A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#1D1A16] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F0E6] transition-colors hover:bg-[#A84A2F]"
                  >
                    Submit Record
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
