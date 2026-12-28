import { AnimatePresence, motion } from 'framer-motion'
import { Bookmark, MoveHorizontal, Pause, Play, Square, Volume2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { CHRONICLES } from '../data/sites'

const COMPARE_IDS = new Set(['chr-sigiriya', 'chr-galle'])

function ComparePlate({ item }) {
  const frameRef = useRef(null)
  const draggingRef = useRef(false)
  const [pos, setPos] = useState(48)

  const setFromClientX = (clientX) => {
    const rect = frameRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    const next = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.max(4, Math.min(96, next)))
  }

  const startDrag = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    draggingRef.current = true
    e.currentTarget.setPointerCapture?.(e.pointerId)
    setFromClientX(e.clientX)
  }

  const moveDrag = (e) => {
    if (!draggingRef.current) return
    setFromClientX(e.clientX)
  }

  const endDrag = (e) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    e.currentTarget.releasePointerCapture?.(e.pointerId)
  }

  const onHandleKey = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPos((p) => Math.max(4, p - 4))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPos((p) => Math.min(96, p + 4))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setPos(4)
    } else if (e.key === 'End') {
      e.preventDefault()
      setPos(96)
    }
  }

  return (
    <div
      ref={frameRef}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className="vault-rule relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden border bg-[#1D1A16] [touch-action:pan-y]"
    >
      <img
        src={item.image}
        alt={item.imageAlt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="pointer-events-none h-full w-full object-cover object-center"
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        aria-hidden="true"
      >
        <img
          src={item.image}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover object-center [filter:sepia(0.68)_grayscale(0.32)_contrast(1.22)_brightness(0.92)]"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16]/45 via-transparent to-transparent"
        aria-hidden="true"
      />

      <span
        className={`font-mono-tech pointer-events-none absolute left-3 top-3 border border-[#C9A875]/55 bg-[#1D1A16]/82 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-[#F5F0E6] transition-opacity duration-200 sm:left-4 sm:top-4 ${
          pos < 18 ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        Archival Plate
      </span>

      <span
        className={`font-mono-tech pointer-events-none absolute right-3 top-3 border border-[#D8CEBD]/40 bg-[#1D1A16]/82 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-[#F5F0E6] transition-opacity duration-200 sm:right-4 sm:top-4 ${
          pos > 82 ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        Present Day
      </span>

      <div
        className="pointer-events-none absolute bottom-0 top-0 w-px bg-[#F5F0E6]/90"
        style={{ left: `${pos}%` }}
        aria-hidden="true"
      />

      <button
        type="button"
        role="slider"
        aria-label={`Compare archival plate and present day photo for ${item.title}`}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onHandleKey}
        onPointerDown={(e) => {
          e.stopPropagation()
          startDrag(e)
        }}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{ left: `${pos}%` }}
        className="absolute top-1/2 z-10 inline-flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 touch-none cursor-ew-resize items-center justify-center border border-[#C9A875] bg-[#1D1A16]/92 text-[#F5F0E6] transition-colors hover:border-[#F5F0E6] hover:bg-[#A84A2F]"
      >
        <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}

function Chapter({ item, idx, saved, toggleSave, audio, onExplore }) {
  const [tab, setTab] = useState('context')
  const imgLeft = idx % 2 === 0
  const playing = audio?.activeId === item.id
  const paused = playing && audio.paused
  const hasCompare = COMPARE_IDS.has(item.id)

  const onAudioClick = () => {
    if (!audio) return
    if (playing) {
      audio.stop()
      return
    }
    onExplore?.(item.id)
    const body = tab === 'context' ? item.historicContext : item.preservationNotes
    audio.play(`${item.title}. ${item.era}, ${item.district}. ${body}`, item.id)
  }

  return (
    <motion.article
      id={item.id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="vault-rule scroll-mt-20 border-t py-14 lg:py-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <figure className={`group lg:col-span-7 ${imgLeft ? 'lg:order-1' : 'lg:order-2'}`}>
          {hasCompare ? (
            <ComparePlate item={item} />
          ) : (
            <div className="vault-rule relative aspect-[16/10] w-full overflow-hidden border bg-[#ECE4D4]">
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16]/45 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          )}
          <figcaption className="font-mono-tech mt-3 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.18em] text-[#6B6255]">
            <span>
              Fig. {item.num} · {item.district.toUpperCase()}
              {hasCompare ? ' · DRAG TO COMPARE' : ''}
            </span>
            <span className="text-[#7C6037]">
              {item.metricLabel}: {item.metricValue}
            </span>
          </figcaption>
        </figure>

        <div className={`flex flex-col lg:col-span-5 ${imgLeft ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="vault-label text-[10.5px]">
              Chapter {item.num} · {item.catalogId}
            </span>
            <div className="flex items-center gap-2">
              {audio?.supported && (
                <>
                  {playing && (
                    <button
                      type="button"
                      onClick={audio.togglePause}
                      className="vault-icon-btn h-8 w-8 border-[#9A7B4F]/55 text-[#7C6037] hover:border-[#A84A2F] hover:text-[#A84A2F]"
                      aria-label={paused ? `Resume audio guide for ${item.title}` : `Pause audio guide for ${item.title}`}
                    >
                      {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onAudioClick}
                    className={`font-mono-tech inline-flex h-8 items-center gap-1.5 border px-2.5 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      playing
                        ? 'border-[#A84A2F] bg-[#A84A2F]/10 text-[#A84A2F]'
                        : 'border-[#D8CEBD] text-[#231F1A] hover:border-[#231F1A] hover:bg-[#ECE4D4]/70'
                    }`}
                    aria-pressed={playing}
                    aria-label={playing ? `Stop audio guide for ${item.title}` : `Listen to audio guide for ${item.title}`}
                  >
                    {playing ? (
                      <>
                        <span className="inline-flex items-end gap-[2px]" aria-hidden="true">
                          <span className={`lv-audio-bar ${paused ? 'is-paused' : ''}`} style={{ animationDelay: '0ms' }} />
                          <span className={`lv-audio-bar ${paused ? 'is-paused' : ''}`} style={{ animationDelay: '220ms' }} />
                          <span className={`lv-audio-bar ${paused ? 'is-paused' : ''}`} style={{ animationDelay: '440ms' }} />
                        </span>
                        <Square className="h-2.5 w-2.5 fill-current" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#7C6037]" />
                        <span>Listen</span>
                      </>
                    )}
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => toggleSave(item.id)}
                className={`h-8 w-8 ${
                  saved
                    ? 'inline-flex items-center justify-center border border-[#A84A2F] bg-[#A84A2F]/10 text-[#A84A2F]'
                    : 'vault-icon-btn'
                }`}
                aria-label={saved ? `Remove ${item.title} from saved items` : `Save ${item.title}`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {playing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-3 flex items-center gap-2.5 border-l-2 border-[#A84A2F] bg-[#ECE4D4]/75 px-3 py-1.5">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 bg-[#A84A2F] ${paused ? 'opacity-50' : 'animate-pulse'}`}
                    aria-hidden="true"
                  />
                  <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[#7C6037]">
                    {paused ? 'Audio Guide Paused' : `Audio Guide · ${tab === 'context' ? 'Historic Context' : 'Preservation Notes'}`}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <h3 className="font-display mt-5 text-[clamp(2.15rem,3.6vw,3.15rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
            {item.title}
          </h3>
          <p className="font-serif-editorial mt-2 text-xl italic text-[#7C6037]">{item.subtitle}</p>

          <dl className="vault-rule mt-6 grid grid-cols-1 gap-3 border-y py-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <div>
              <dt className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-[#6B6255]">
                Year
              </dt>
              <dd className="font-mono-tech mt-0.5 text-[11px] text-[#231F1A]">{item.era}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-[#6B6255]">
                Region
              </dt>
              <dd className="font-mono-tech mt-0.5 text-[11px] text-[#231F1A]">{item.district}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-[#6B6255]">
                Coordinates
              </dt>
              <dd className="font-mono-tech mt-0.5 text-[11px] text-[#7C6037]">{item.coordinates}</dd>
            </div>
          </dl>

          <div className="vault-rule mt-6 flex items-center gap-6 border-b">
            <button
              type="button"
              onClick={() => {
                setTab('context')
                onExplore?.(item.id)
              }}
              className={`vault-tab pb-2.5 ${tab === 'context' ? 'is-active' : ''}`}
            >
              Historic Context
              {tab === 'context' && (
                <motion.span
                  layoutId={`chronicle-tab-${item.id}`}
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('preservation')
                onExplore?.(item.id)
              }}
              className={`vault-tab pb-2.5 ${tab === 'preservation' ? 'is-active' : ''}`}
            >
              Preservation Notes
              {tab === 'preservation' && (
                <motion.span
                  layoutId={`chronicle-tab-${item.id}`}
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                />
              )}
            </button>
          </div>

          <div className="mt-5 min-h-[116px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={tab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="text-[14.5px] leading-[1.74] text-[#6B6255]"
              >
                {tab === 'context' ? item.historicContext : item.preservationNotes}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function ChroniclesSection({ savedIds, toggleSave, audio, onExploreChronicle }) {
  return (
    <section
      id="chronicles"
      className="scroll-mt-20 bg-[#F5F0E6] px-5 pb-16 pt-20 text-[#231F1A] sm:px-8 sm:pb-20 sm:pt-24 lg:px-12 lg:pb-24 lg:pt-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="vault-label text-[10.5px]">Volume I / Heritage Chronicles</p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,3.7rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
              Chronicles in <span className="italic text-[#A84A2F]">Stone &amp; Timber</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Four sites and traditions shown with dates, coordinates, and field notes. Switch
            each chapter between historical context and current conservation work.
          </p>
        </motion.div>

        <div className="vault-rule mt-10 border-b">
          {CHRONICLES.map((item, idx) => (
            <Chapter
              key={item.id}
              item={item}
              idx={idx}
              saved={savedIds.includes(item.id)}
              toggleSave={toggleSave}
              audio={audio}
              onExplore={onExploreChronicle}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ChroniclesSection
