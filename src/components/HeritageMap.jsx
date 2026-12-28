import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Compass,
  ExternalLink,
  Hand,
  Layers,
  MapPin,
  Move,
  Orbit,
  Rotate3d,
  RotateCcw,
  X,
  ZoomIn,
} from 'lucide-react'
import { Map as MapLibreMap, Marker, NavigationControl, setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MAP_STYLE } from '../data/mapStyle'
import { fmtCoords, MAP_HOME, MAP_SITES } from '../data/sites'

setWorkerUrl(workerUrl)

function buildPin(site, onClick) {
  const label = fmtCoords(site.lat, site.lng)
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'lv-pin'
  btn.setAttribute('aria-label', `${site.name} (${label})`)

  const tip = document.createElement('span')
  tip.className = 'lv-pin-tooltip'
  const tipName = document.createElement('span')
  tipName.className = 'lv-pin-tooltip-name'
  tipName.textContent = site.shortName
  const tipCoords = document.createElement('span')
  tipCoords.className = 'lv-pin-tooltip-coords'
  tipCoords.textContent = label
  tip.append(tipName, tipCoords)

  const head = document.createElement('span')
  head.className = 'lv-pin-head'
  const core = document.createElement('span')
  core.className = 'lv-pin-core'
  head.append(core)

  const stem = document.createElement('span')
  stem.className = 'lv-pin-stem'

  btn.append(tip, head, stem)
  btn.addEventListener('click', (e) => {
    e.stopPropagation()
    onClick(site)
  })
  return btn
}

function HeritageMap({ onOpenChronicle, onOpenCraft, focusReq, onExploreSite }) {
  const boxRef = useRef(null)
  const mapRef = useRef(null)
  const pinElsRef = useRef({})
  const rafRef = useRef(0)
  const orbitRef = useRef(false)

  const [activeId, setActiveId] = useState(null)
  const [is3D, setIs3D] = useState(true)
  const [orbiting, setOrbiting] = useState(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [showHints, setShowHints] = useState(true)

  const site = MAP_SITES.find((s) => s.id === activeId) || null

  const stopOrbit = useCallback(() => {
    orbitRef.current = false
    setOrbiting(false)
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
  }, [])

  const focusSite = useCallback((item) => {
    stopOrbit()
    setActiveId(item.id)
    onExploreSite?.(item.id)
    const map = mapRef.current
    if (!map) return
    setIs3D(true)
    map.flyTo({ center: item.coords, zoom: 14.5, pitch: 65, bearing: 25, duration: 2200, essential: true })
  }, [stopOrbit, onExploreSite])

  useEffect(() => {
    Object.entries(pinElsRef.current).forEach(([id, el]) => {
      el.classList.toggle('is-active', id === activeId)
    })
  }, [activeId])

  useEffect(() => {
    if (!focusReq?.id) return
    const target = MAP_SITES.find((item) => item.id === focusReq.id)
    if (!target) return
    queueMicrotask(() => focusSite(target))
  }, [focusReq, focusSite])

  useEffect(() => {
    const el = boxRef.current
    if (!el || mapRef.current) return undefined

    let map
    try {
      map = new MapLibreMap({
        container: el,
        style: MAP_STYLE,
        ...MAP_HOME,
        maxPitch: 75,
        minZoom: 5.5,
        maxZoom: 18,
        attributionControl: true,
        cooperativeGestures: false,
      })
    } catch {
      queueMicrotask(() => setError('WebGL 3D terrain context could not be initialized on this browser.'))
      return undefined
    }

    mapRef.current = map
    map.addControl(new NavigationControl({ visualizePitch: true, showCompass: true, showZoom: true }), 'top-right')

    const onInterrupt = (e) => {
      if (orbitRef.current && e?.originalEvent) stopOrbit()
    }

    map.on('dragstart', onInterrupt)
    map.on('zoomstart', onInterrupt)
    map.on('pitchstart', onInterrupt)
    map.on('rotatestart', onInterrupt)
    map.on('load', () => setReady(true))
    map.on('pitchend', () => setIs3D(map.getPitch() > 15))

    const markers = MAP_SITES.map((item) => {
      const btn = buildPin(item, focusSite)
      pinElsRef.current[item.id] = btn
      return new Marker({ element: btn, anchor: 'bottom' }).setLngLat(item.coords).addTo(map)
    })

    const onResize = () => map.resize()
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      stopOrbit()
      markers.forEach((m) => m.remove())
      pinElsRef.current = {}
      map.remove()
      mapRef.current = null
    }
  }, [focusSite, stopOrbit])

  const resetView = () => {
    stopOrbit()
    setActiveId(null)
    setIs3D(true)
    mapRef.current?.flyTo({ ...MAP_HOME, duration: 1600, essential: true })
  }

  const toggleTilt = () => {
    const map = mapRef.current
    if (!map) return
    const next = !is3D
    setIs3D(next)
    map.easeTo({ pitch: next ? 60 : 0, duration: 900, essential: true })
  }

  const toggleOrbit = () => {
    const map = mapRef.current
    if (!map) return
    if (orbitRef.current) {
      stopOrbit()
      return
    }
    orbitRef.current = true
    setOrbiting(true)
    if (map.getPitch() < 25) {
      setIs3D(true)
      map.easeTo({ pitch: 55, duration: 700 })
    }
    const tick = () => {
      if (!orbitRef.current || !mapRef.current) return
      mapRef.current.setBearing((mapRef.current.getBearing() + 0.14) % 360)
      rafRef.current = window.requestAnimationFrame(tick)
    }
    rafRef.current = window.requestAnimationFrame(tick)
  }

  const openEntry = (item) => {
    if (item.targetType === 'chronicle') onOpenChronicle(item.targetId)
    else onOpenCraft(item.targetId)
  }

  return (
    <section
      id="atlas"
      className="vault-rule scroll-mt-20 border-b bg-[#ECE4D4] px-5 py-20 text-[#231F1A] sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[#C9BBA4] pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="vault-label text-[10.5px]">Cartographic Survey / 3D Satellite Terrain</p>
            <h2 className="font-display mt-3 text-[clamp(2.35rem,4.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
              Sri Lanka <span className="italic text-[#A84A2F]">Heritage Atlas</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Satellite imagery over Sri Lanka’s elevation model, marking six monuments and
            craft hubs. Select a pin or list row to inspect the site.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-0"
        >
          <aside className="order-2 flex flex-col border border-[#C9BBA4] bg-[#F5F0E6] lg:order-1 lg:col-span-3 lg:border-r-0">
            <div className="vault-rule flex items-center justify-between border-b px-5 py-3.5">
              <span className="vault-label inline-flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-[#A84A2F]" />
                Site Index (06)
              </span>
              <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#6B6255]">
                WGS84
              </span>
            </div>

            <div className="divide-y divide-[#D8CEBD]">
              {MAP_SITES.map((item) => {
                const active = activeId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => focusSite(item)}
                    className={`group flex w-full flex-col px-5 py-4 text-left transition-colors ${
                      active
                        ? 'bg-[#1D1A16] text-[#F5F0E6]'
                        : 'bg-[#F5F0E6] text-[#231F1A] hover:bg-[#ECE4D4]/75'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-tech text-[10px] uppercase tracking-[0.18em] ${
                          active ? 'text-[#C9A875]' : 'text-[#7C6037]'
                        }`}
                      >
                        {item.num} · {item.type}
                      </span>
                      <span
                        className={`h-2 w-2 rotate-45 border transition-colors ${
                          active
                            ? 'border-[#F5F0E6] bg-[#A84A2F]'
                            : 'border-[#9A7B4F] bg-transparent group-hover:bg-[#A84A2F]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-display mt-1.5 text-[21px] font-medium leading-tight">
                      {item.name}
                    </span>
                    <span
                      className={`font-mono-tech mt-1 text-[9.5px] tracking-[0.12em] ${
                        active ? 'text-[#D8CEBD]/75' : 'text-[#6B6255]'
                      }`}
                    >
                      {fmtCoords(item.lat, item.lng)}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="vault-rule mt-auto border-t bg-[#ECE4D4]/55 px-5 py-3.5">
              <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#6B6255]">
                Select a site to fly the 3D camera
              </p>
            </div>
          </aside>

          <div className="lv-atlas-map relative order-1 h-[460px] w-full overflow-hidden border border-[#C9BBA4] bg-[#1D1A16] sm:h-[540px] lg:order-2 lg:col-span-9 lg:h-[620px]">
            <div ref={boxRef} className="h-full w-full" />

            {error && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#1D1A16] p-8 text-center text-[#F5F0E6]">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C9A875]">
                    3D Terrain Unavailable
                  </p>
                  <p className="font-display mt-2 text-2xl">{error}</p>
                </div>
              </div>
            )}

            {!ready && !error && (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#1D1A16]/75">
                <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#C9A875]">
                  Loading Satellite Elevation Terrain...
                </p>
              </div>
            )}

            <div className="absolute left-3 right-14 top-3 z-20 flex flex-wrap items-center gap-2 sm:left-4 sm:top-4">
              <button
                type="button"
                onClick={resetView}
                className="vault-rule inline-flex items-center gap-1.5 border bg-[#F5F0E6]/94 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#231F1A] backdrop-blur-sm transition-colors hover:bg-[#1D1A16] hover:text-[#F5F0E6]"
              >
                <RotateCcw className="h-3 w-3 text-[#A84A2F]" />
                <span>Reset Island View</span>
              </button>

              <button
                type="button"
                onClick={toggleTilt}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur-sm transition-colors ${
                  is3D
                    ? 'border-[#1D1A16] bg-[#1D1A16]/92 text-[#F5F0E6]'
                    : 'border-[#D8CEBD] bg-[#F5F0E6]/94 text-[#231F1A] hover:bg-[#ECE4D4]'
                }`}
              >
                <Layers className="h-3 w-3 text-[#C9A875]" />
                <span>{is3D ? '3D Tilt: On' : '3D Tilt: Flat'}</span>
              </button>

              <button
                type="button"
                onClick={toggleOrbit}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur-sm transition-colors ${
                  orbiting
                    ? 'border-[#A84A2F] bg-[#A84A2F] text-[#F5F0E6]'
                    : 'border-[#D8CEBD] bg-[#F5F0E6]/94 text-[#231F1A] hover:bg-[#ECE4D4]'
                }`}
              >
                <Orbit className="h-3 w-3" />
                <span>{orbiting ? 'Stop Orbit' : 'Auto Orbit'}</span>
              </button>
            </div>

            <AnimatePresence>
              {site && (
                <motion.article
                  key={site.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="group absolute bottom-3 left-3 right-3 z-20 max-w-[390px] border border-[#C9A875]/60 bg-[#F5F0E6]/95 text-[#231F1A] backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-auto"
                >
                  <div className="vault-rule relative aspect-[16/9] w-full overflow-hidden border-b bg-[#1D1A16]">
                    <img
                      src={site.image}
                      alt={site.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16]/75 via-[#1D1A16]/20 to-transparent"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveId(null)}
                      aria-label="Close location placard"
                      className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center border border-[#F5F0E6]/35 bg-[#1D1A16]/75 text-[#F5F0E6] transition-colors hover:border-[#C9A875] hover:bg-[#A84A2F]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <div className="font-mono-tech absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-[9.5px] uppercase tracking-[0.16em] text-[#F5F0E6]">
                      <span>{site.era}</span>
                      <span className="text-[#C9A875]">{site.catalogId}</span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-display text-2xl font-medium leading-tight text-[#231F1A]">
                      {site.name}
                    </h3>
                    <p className="font-mono-tech mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[9.5px] uppercase tracking-[0.12em] text-[#6B6255]">
                      <span className="inline-flex items-center gap-1 text-[#A84A2F]">
                        <MapPin className="h-3 w-3" />
                        {site.district}
                      </span>
                      <span>·</span>
                      <span className="text-[#7C6037]">{fmtCoords(site.lat, site.lng)}</span>
                    </p>
                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#6B6255]">
                      {site.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEntry(site)}
                        className="vault-btn flex-1 px-3.5 py-2 text-[10px]"
                      >
                        <span>Read Full Entry</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>

                      <a
                        href={`https://www.google.com/maps?q=${site.lat},${site.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="vault-btn-outline border-[#231F1A]/40 px-3.5 py-2 text-[10px] hover:border-[#231F1A] hover:bg-[#ECE4D4] hover:text-[#231F1A]"
                      >
                        <span>Google Maps</span>
                        <ExternalLink className="h-3 w-3 text-[#9A7B4F]" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <AnimatePresence>
          {showHints && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 border border-t-0 border-[#C9BBA4] bg-[#F5F0E6] px-4 py-3 text-[#231F1A] sm:px-5">
                <div className="hidden flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-[9.5px] uppercase tracking-[0.14em] md:flex">
                  <span className="inline-flex items-center gap-2 text-[#6B6255]">
                    <Move className="h-3.5 w-3.5 text-[#9A7B4F]" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-[#1D1A16]">Drag:</strong> Pan
                    </span>
                  </span>
                  <span className="h-3 w-px bg-[#D8CEBD]" aria-hidden="true" />
                  <span className="inline-flex items-center gap-2 text-[#6B6255]">
                    <ZoomIn className="h-3.5 w-3.5 text-[#9A7B4F]" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-[#1D1A16]">Scroll:</strong> Zoom
                    </span>
                  </span>
                  <span className="h-3 w-px bg-[#D8CEBD]" aria-hidden="true" />
                  <span className="inline-flex items-center gap-2 text-[#6B6255]">
                    <Rotate3d className="h-3.5 w-3.5 text-[#9A7B4F]" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-[#1D1A16]">
                        Right-click drag (or Ctrl + drag):
                      </strong>{' '}
                      Rotate &amp; tilt 3D
                    </span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-tech text-[9.5px] uppercase tracking-[0.13em] md:hidden">
                  <span className="inline-flex items-center gap-1.5 text-[#6B6255]">
                    <Hand className="h-3.5 w-3.5 text-[#9A7B4F]" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-[#1D1A16]">1 finger:</strong> Pan
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#6B6255]">
                    <ZoomIn className="h-3.5 w-3.5 text-[#9A7B4F]" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-[#1D1A16]">Pinch:</strong> Zoom
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#6B6255]">
                    <Rotate3d className="h-3.5 w-3.5 text-[#9A7B4F]" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-[#1D1A16]">
                        2-finger drag / twist:
                      </strong>{' '}
                      Tilt &amp; rotate 3D
                    </span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowHints(false)}
                  aria-label="Dismiss 3D map navigation hints"
                  className="font-mono-tech inline-flex shrink-0 items-center gap-1.5 border border-[#D8CEBD] bg-[#ECE4D4]/55 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.16em] text-[#1D1A16] transition-colors hover:border-[#1D1A16] hover:bg-[#1D1A16] hover:text-[#F5F0E6]"
                >
                  <span>Got it</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default HeritageMap
