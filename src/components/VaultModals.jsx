import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bookmark, CheckCircle2, Trash2, X } from 'lucide-react'
import { useCallback, useState } from 'react'
import { useOverlay } from '../hooks/useOverlay'

export function SavedDrawer({ open, onClose, items, onRemove, onNav, passport, user, onOpenAuth }) {
  const [tab, setTab] = useState('saved')
  const [resetNote, setResetNote] = useState(false)

  useOverlay(open, onClose)

  const handleReset = () => {
    passport?.resetPassport()
    setResetNote(true)
    window.setTimeout(() => setResetNote(false), 2200)
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Collection and Explorer Passport"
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
            className="vault-rule relative z-10 flex h-full w-full max-w-md flex-col border-l bg-[#F5F0E6] p-6 text-[#231F1A]"
          >
            <div className="vault-rule flex items-start justify-between border-b pb-5">
              <div>
                <p className="vault-label">
                  {tab === 'saved'
                    ? `Bookmarked Artifacts · ${items.length}`
                    : `Collector Stamps · ${passport?.unlockedCount || 0} / 4`}
                </p>
                <h2 className="font-display mt-1 text-3xl font-normal text-[#231F1A]">
                  {tab === 'saved' ? 'Saved Collection' : 'Explorer Passport'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="vault-icon-btn h-9 w-9"
                aria-label="Close drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="vault-rule mt-4 flex items-center gap-6 border-b"
              role="tablist"
              aria-label="Drawer view"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'saved'}
                onClick={() => setTab('saved')}
                className={`vault-tab ${tab === 'saved' ? 'is-active' : ''}`}
              >
                Saved Plates ({items.length})
                {tab === 'saved' && (
                  <motion.span
                    layoutId="drawer-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                  />
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={tab === 'passport'}
                onClick={() => setTab('passport')}
                className={`vault-tab ${tab === 'passport' ? 'is-active' : ''}`}
              >
                Explorer Passport
                {tab === 'passport' && (
                  <motion.span
                    layoutId="drawer-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                  />
                )}
              </button>
            </div>

            <div className="mt-5 flex-1 overflow-y-auto pr-1">
              <AnimatePresence mode="wait">
                {tab === 'saved' ? (
                  <motion.div
                    key="saved"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="divide-y divide-[#D8CEBD]"
                  >
                    {items.length === 0 ? (
                      <div className="vault-rule flex flex-col items-center justify-center border border-dashed px-6 py-16 text-center">
                        <Bookmark className="h-6 w-6 text-[#9A7B4F]" />
                        <p className="font-display mt-4 text-2xl font-normal text-[#231F1A]">
                          Your collection is empty
                        </p>
                        <p className="mt-1.5 max-w-xs text-sm text-[#6B6255]">
                          Bookmark pillars, chronicles, or craft entries to curate a personal
                          reading list.
                        </p>
                      </div>
                    ) : (
                      items.map((item) => (
                        <div key={item.id} className="py-5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="vault-label tracking-[0.18em]">{item.catalogId}</span>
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
                          <p className="mt-1 text-xs leading-relaxed text-[#6B6255]">
                            {item.subtitle}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <span className="vault-label tracking-[0.12em]">
                              {item.coordinates}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                onClose()
                                onNav(item.target || item.id)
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
                  </motion.div>
                ) : (
                  <motion.div
                    key="passport"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6 pb-4"
                  >
                    <div className="vault-rule border bg-[#ECE4D4]/60 p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#231F1A]">
                          {passport.explored} / {passport.totalPlates} Archive Plates Explored
                        </span>
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7C6037]">
                          {Math.round((passport.explored / passport.totalPlates) * 100)}%
                        </span>
                      </div>
                      <div className="mt-3 h-[2px] w-full bg-[#D8CEBD]">
                        <motion.div
                          className="h-full origin-left bg-[#9A7B4F]"
                          initial={{ width: 0 }}
                          animate={{
                            width: `${(passport.explored / passport.totalPlates) * 100}%`,
                          }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                      <p className="mt-2.5 text-[12px] leading-relaxed text-[#6B6255]">
                        Open Chronicles, Craft stories, 3D Atlas landmarks, and finish the
                        Reading Card quiz to earn collector stamps.
                      </p>

                      {user ? (
                        <p className="mt-3 border-t border-[#D8CEBD] pt-2.5 font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#3B543E]">
                          Cloud Sync Active · {user.email}
                        </p>
                      ) : (
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#D8CEBD] pt-2.5">
                          <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#6B6255]">
                            Saved locally as guest
                          </span>
                          <button
                            type="button"
                            onClick={onOpenAuth}
                            className="font-mono-tech border-b border-[#9A7B4F] pb-0.5 text-[9.5px] uppercase tracking-[0.14em] text-[#7C6037] transition-colors hover:border-[#A84A2F] hover:text-[#A84A2F]"
                          >
                            Sign in to sync
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {passport.stamps.map((stamp) => (
                        <div
                          key={stamp.id}
                          className={`relative flex min-h-[126px] flex-col justify-between p-3.5 transition-colors ${
                            stamp.unlocked
                              ? 'border-[1.5px] border-[#A84A2F] bg-[#A84A2F]/[0.06] text-[#231F1A]'
                              : 'border border-dashed border-[#C9BBA4] bg-[#ECE4D4]/25 text-[#6B6255]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 font-mono-tech text-[9px] uppercase tracking-[0.14em]">
                            <span className={stamp.unlocked ? 'text-[#A84A2F]' : 'text-[#6B6255]/80'}>
                              {stamp.code}
                            </span>
                            {stamp.unlocked ? (
                              <span className="border border-[#A84A2F]/60 px-1.5 py-0.5 text-[8px] font-medium tracking-[0.16em] text-[#A84A2F]">
                                Stamped
                              </span>
                            ) : (
                              <span className="text-[8.5px] text-[#6B6255]/75">Locked</span>
                            )}
                          </div>

                          <div className="my-2">
                            <p
                              className={`font-display text-[21px] font-medium leading-[1.12] ${
                                stamp.unlocked ? 'text-[#231F1A]' : 'text-[#6B6255]'
                              }`}
                            >
                              {stamp.title}
                            </p>
                            <p className="mt-1 text-[11px] leading-snug text-[#6B6255]">
                              {stamp.goal}
                            </p>
                          </div>

                          <div
                            className={`flex items-center justify-between border-t pt-2 font-mono-tech text-[9.5px] uppercase tracking-[0.12em] ${
                              stamp.unlocked
                                ? 'border-[#A84A2F]/35 text-[#A84A2F]'
                                : 'border-[#D8CEBD] text-[#6B6255]/80'
                            }`}
                          >
                            <span>{stamp.progress}</span>
                            {stamp.unlocked && <CheckCircle2 className="h-3.5 w-3.5" />}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="vault-rule divide-y divide-[#D8CEBD] border-y font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                      <div className="flex items-center justify-between py-2.5">
                        <span className="text-[#6B6255]">Chronicles Viewed</span>
                        <span className="text-[#231F1A]">{passport.chronicleCount} / 4</span>
                      </div>
                      <div className="flex items-center justify-between py-2.5">
                        <span className="text-[#6B6255]">Craft Stories Opened</span>
                        <span className="text-[#231F1A]">{passport.craftCount} / 6</span>
                      </div>
                      <div className="flex items-center justify-between py-2.5">
                        <span className="text-[#6B6255]">Atlas Landmarks Visited</span>
                        <span className="text-[#231F1A]">{passport.mapCount} / 6</span>
                      </div>
                      <div className="flex items-center justify-between py-2.5">
                        <span className="text-[#6B6255]">Quiz Best Score</span>
                        <span className="text-[#7C6037]">
                          {passport.quizDone ? `${passport.quizBest} / 5` : 'Not Taken'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="font-mono-tech border-b border-[#C9BBA4] pb-0.5 text-[10px] uppercase tracking-[0.16em] text-[#6B6255] transition-colors hover:border-[#A84A2F] hover:text-[#A84A2F]"
                      >
                        Reset Progress
                      </button>
                      {resetNote && (
                        <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#A84A2F]">
                          Progress Cleared
                        </span>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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

  const reset = useCallback(() => {
    setReceipt('')
    setTitle('')
    setRegion('')
    setNotes('')
    onClose()
  }, [onClose])

  useOverlay(open, reset)

  const onSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !notes.trim()) return
    setReceipt(`LV-SUB-${Math.floor(1000 + Math.random() * 9000)}`)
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
            onClick={reset}
            className="absolute inset-0 bg-[#1D1A16]/70 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="vault-card relative z-10 w-full max-w-lg p-6 text-[#231F1A] sm:p-9"
          >
            <div className="vault-rule flex items-start justify-between gap-4 border-b pb-5">
              <div>
                <p className="vault-label">Field Submission</p>
                <h2 className="font-display mt-1 text-3xl font-normal text-[#231F1A]">
                  Contribute a Record
                </h2>
              </div>
              <button
                type="button"
                onClick={reset}
                className="vault-icon-btn h-9 w-9"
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
                  <button type="button" onClick={reset} className="vault-btn">
                    Return to Archive
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="submit-title"
                    className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-[#6B6255]"
                  >
                    Artifact or Story Title
                  </label>
                  <input
                    id="submit-title"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ambalangoda Kolam Carving Lineage"
                    className="vault-input"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="submit-category"
                      className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-[#6B6255]"
                    >
                      Collection
                    </label>
                    <select
                      id="submit-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="vault-input"
                    >
                      <option value="Monument">Historic Monument</option>
                      <option value="Craft">Traditional Craft</option>
                      <option value="Folklore">Folklore &amp; Oral Verse</option>
                      <option value="Festival">Festival &amp; Ritual</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="submit-region"
                      className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-[#6B6255]"
                    >
                      Province or Coordinates
                    </label>
                    <input
                      id="submit-region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      placeholder="Central Province"
                      className="vault-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="submit-notes"
                    className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-[#6B6255]"
                  >
                    Archival Notes
                  </label>
                  <textarea
                    id="submit-notes"
                    required
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share provenance, family oral history, materials, or historical dates..."
                    className="vault-input resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-4 pt-2">
                  <button
                    type="button"
                    onClick={reset}
                    className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#6B6255] transition-colors hover:text-[#231F1A]"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="vault-btn">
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
