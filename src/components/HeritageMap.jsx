import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Compass,
  ExternalLink,
  Layers,
  MapPin,
  Orbit,
  RotateCcw,
  X,
} from 'lucide-react'
import {
  Map as MapLibreMap,
  Marker,
  NavigationControl,
  setWorkerUrl,
} from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ATLAS_LOCATIONS } from '../data/archiveData'

setWorkerUrl(workerUrl)

const INITIAL_VIEW = {
  center: [80.7, 7.68],
  zoom: 6.65,
  pitch: 50,
  bearing: -14,
}

const MAP_STYLE = {
  version: 8,
  sources: {
    'esri-imagery': {
      type: 'raster',
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 19,
      attribution: 'Tiles © Esri, Maxar, Earthstar Geographics',
    },
    'esri-labels': {
      type: 'raster',
      tiles: [
        'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 19,
    },
    'terrain-dem': {
      type: 'raster-dem',
      tiles: [
        'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
      ],
      encoding: 'terrarium',
      tileSize: 256,
      maxzoom: 15,
      attribution: 'Elevation © AWS Open Data Terrain Tiles',
    },
    'hillshade-dem': {
      type: 'raster-dem',
      tiles: [
        'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
      ],
      encoding: 'terrarium',
      tileSize: 256,
      maxzoom: 15,
    },
  },
  terrain: {
    source: 'terrain-dem',
    exaggeration: 1.6,
  },
  sky: {
    'sky-color': '#DFD6C7',
    'sky-horizon-blend': 0.5,
    'horizon-color': '#F5F0E6',
    'horizon-fog-blend': 0.45,
    'fog-color': '#E8DEC9',
    'fog-ground-blend': 0.3,
    'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 4, 0.72, 14, 0.3],
  },
  layers: [
    {
      id: 'bg-basalt',
      type: 'background',
      paint: { 'background-color': '#1D1A16' },
    },
    {
      id: 'esri-imagery-layer',
      type: 'raster',
      source: 'esri-imagery',
      minzoom: 0,
      maxzoom: 22,
    },
    {
      id: 'terrain-hillshade',
      type: 'hillshade',
      source: 'hillshade-dem',
      paint: {
        'hillshade-exaggeration': 0.42,
        'hillshade-shadow-color': '#1D1A16',
        'hillshade-highlight-color': '#F5F0E6',
        'hillshade-accent-color': '#9A7B4F',
      },
    },
    {
      id: 'esri-labels-layer',
      type: 'raster',
      source: 'esri-labels',
      paint: {
        'raster-opacity': 0.85,
      },
    },
  ],
}

export default function HeritageMap({ onOpenChronicle, onOpenCraft }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const markerElsRef = useRef({})
  const orbitRafRef = useRef(0)
  const orbitingRef = useRef(false)

  const [selectedId, setSelectedId] = useState(null)
  const [is3D, setIs3D] = useState(true)
  const [isOrbiting, setIsOrbiting] = useState(false)
  const [mapReady, setMapReady] = useState(false)
  const [mapError, setMapError] = useState('')

  const selectedLocation =
    ATLAS_LOCATIONS.find((loc) => loc.id === selectedId) || null

  const stopOrbit = useCallback(() => {
    orbitingRef.current = false
    setIsOrbiting(false)
    if (orbitRafRef.current) {
      window.cancelAnimationFrame(orbitRafRef.current)
      orbitRafRef.current = 0
    }
  }, [])

  const focusLocation = useCallback(
    (loc) => {
      stopOrbit()
      setSelectedId(loc.id)
      const map = mapRef.current
      if (!map) return
      setIs3D(true)
      map.flyTo({
        center: loc.coords,
        zoom: 14.5,
        pitch: 65,
        bearing: 25,
        duration: 2200,
        essential: true,
      })
    },
    [stopOrbit],
  )

  useEffect(() => {
    const els = markerElsRef.current
    Object.entries(els).forEach(([id, el]) => {
      if (id === selectedId) {
        el.classList.add('is-active')
      } else {
        el.classList.remove('is-active')
      }
    })
  }, [selectedId])

  useEffect(() => {
    const container = containerRef.current
    if (!container || mapRef.current) return undefined

    let map
    const createdMarkers = []

    try {
      map = new MapLibreMap({
        container,
        style: MAP_STYLE,
        center: INITIAL_VIEW.center,
        zoom: INITIAL_VIEW.zoom,
        pitch: INITIAL_VIEW.pitch,
        bearing: INITIAL_VIEW.bearing,
        maxPitch: 75,
        minZoom: 5.5,
        maxZoom: 18,
        attributionControl: true,
        cooperativeGestures: false,
      })
    } catch {
      queueMicrotask(() => {
        setMapError('WebGL 3D terrain context could not be initialized on this browser.')
      })
      return undefined
    }

    mapRef.current = map

    map.addControl(
      new NavigationControl({
        visualizePitch: true,
        showCompass: true,
        showZoom: true,
      }),
      'top-right',
    )

    const handleUserInterrupt = (e) => {
      if (orbitingRef.current && e && e.originalEvent) {
        stopOrbit()
      }
    }

    map.on('dragstart', handleUserInterrupt)
    map.on('zoomstart', handleUserInterrupt)
    map.on('pitchstart', handleUserInterrupt)
    map.on('rotatestart', handleUserInterrupt)

    map.on('load', () => {
      setMapReady(true)
    })

    map.on('pitchend', () => {
      setIs3D(map.getPitch() > 15)
    })

    ATLAS_LOCATIONS.forEach((loc) => {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'lv-pin'
      btn.setAttribute('aria-label', `${loc.name} (${loc.coordLabel})`)

      const tooltip = document.createElement('span')
      tooltip.className = 'lv-pin-tooltip'
      const tooltipName = document.createElement('span')
      tooltipName.className = 'lv-pin-tooltip-name'
      tooltipName.textContent = loc.shortName
      const tooltipCoords = document.createElement('span')
      tooltipCoords.className = 'lv-pin-tooltip-coords'
      tooltipCoords.textContent = loc.coordLabel
      tooltip.appendChild(tooltipName)
      tooltip.appendChild(tooltipCoords)

      const head = document.createElement('span')
      head.className = 'lv-pin-head'
      const core = document.createElement('span')
      core.className = 'lv-pin-core'
      head.appendChild(core)

      const stem = document.createElement('span')
      stem.className = 'lv-pin-stem'

      btn.appendChild(tooltip)
      btn.appendChild(head)
      btn.appendChild(stem)

      btn.addEventListener('click', (e) => {
        e.stopPropagation()
        focusLocation(loc)
      })

      markerElsRef.current[loc.id] = btn

      const marker = new Marker({
        element: btn,
        anchor: 'bottom',
      })
        .setLngLat(loc.coords)
        .addTo(map)

      createdMarkers.push(marker)
    })

    const handleResize = () => map.resize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      stopOrbit()
      createdMarkers.forEach((m) => m.remove())
      markerElsRef.current = {}
      map.remove()
      mapRef.current = null
    }
  }, [focusLocation, stopOrbit])

  const handleResetView = () => {
    stopOrbit()
    setSelectedId(null)
    setIs3D(true)
    const map = mapRef.current
    if (!map) return
    map.flyTo({
      center: INITIAL_VIEW.center,
      zoom: INITIAL_VIEW.zoom,
      pitch: INITIAL_VIEW.pitch,
      bearing: INITIAL_VIEW.bearing,
      duration: 1600,
      essential: true,
    })
  }

  const handleToggleTilt = () => {
    const map = mapRef.current
    if (!map) return
    const next3D = !is3D
    setIs3D(next3D)
    map.easeTo({
      pitch: next3D ? 60 : 0,
      duration: 900,
      essential: true,
    })
  }

  const handleToggleOrbit = () => {
    const map = mapRef.current
    if (!map) return
    if (orbitingRef.current) {
      stopOrbit()
      return
    }
    orbitingRef.current = true
    setIsOrbiting(true)
    if (map.getPitch() < 25) {
      setIs3D(true)
      map.easeTo({ pitch: 55, duration: 700 })
    }
    const step = () => {
      if (!orbitingRef.current || !mapRef.current) return
      const nextBearing = (mapRef.current.getBearing() + 0.14) % 360
      mapRef.current.setBearing(nextBearing)
      orbitRafRef.current = window.requestAnimationFrame(step)
    }
    orbitRafRef.current = window.requestAnimationFrame(step)
  }

  const handleReadEntry = (loc) => {
    if (loc.targetType === 'chronicle') {
      onOpenChronicle(loc.targetId)
    } else {
      onOpenCraft(loc.targetId)
    }
  }

  return (
    <section
      id="atlas"
      className="scroll-mt-20 border-b border-[#D8CEBD] bg-[#ECE4D4] px-5 py-20 text-[#231F1A] sm:px-8 sm:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#C9BBA4] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              Cartographic Survey / 3D Satellite Terrain
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.35rem,4.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#231F1A]">
              Sri Lanka <span className="italic text-[#A84A2F]">Heritage Atlas</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
            Navigate elevated satellite terrain spanning ancient dry-zone plains to the central
            highlands. Select any diamond marker or index row to fly over the landmark.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-0">
          <aside className="order-2 flex flex-col border border-[#C9BBA4] bg-[#F5F0E6] lg:order-1 lg:col-span-3 lg:border-r-0">
            <div className="flex items-center justify-between border-b border-[#D8CEBD] px-5 py-3.5">
              <span className="font-mono-tech inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                <Compass className="h-3.5 w-3.5 text-[#A84A2F]" />
                Site Index (06)
              </span>
              <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#6B6255]">
                WGS84
              </span>
            </div>

            <div className="divide-y divide-[#D8CEBD]">
              {ATLAS_LOCATIONS.map((loc) => {
                const isActive = selectedId === loc.id
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => focusLocation(loc)}
                    className={`group flex w-full flex-col px-5 py-4 text-left transition-colors ${
                      isActive
                        ? 'bg-[#1D1A16] text-[#F5F0E6]'
                        : 'bg-[#F5F0E6] text-[#231F1A] hover:bg-[#ECE4D4]/75'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-tech text-[10px] uppercase tracking-[0.18em] ${
                          isActive ? 'text-[#C9A875]' : 'text-[#9A7B4F]'
                        }`}
                      >
                        {loc.index} · {loc.type}
                      </span>
                      <span
                        className={`h-2 w-2 rotate-45 border transition-colors ${
                          isActive
                            ? 'border-[#F5F0E6] bg-[#A84A2F]'
                            : 'border-[#9A7B4F] bg-transparent group-hover:bg-[#A84A2F]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-display mt-1.5 text-[21px] font-medium leading-tight">
                      {loc.name}
                    </span>
                    <span
                      className={`font-mono-tech mt-1 text-[9.5px] tracking-[0.12em] ${
                        isActive ? 'text-[#D8CEBD]/75' : 'text-[#6B6255]'
                      }`}
                    >
                      {loc.coordLabel}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-auto border-t border-[#D8CEBD] bg-[#ECE4D4]/55 px-5 py-3.5">
              <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#6B6255]">
                Drag to pan · Right-drag or Ctrl+drag to tilt &amp; rotate
              </p>
            </div>
          </aside>

          <div className="lv-atlas-map relative order-1 h-[460px] w-full overflow-hidden border border-[#C9BBA4] bg-[#1D1A16] sm:h-[540px] lg:order-2 lg:col-span-9 lg:h-[620px]">
            <div ref={containerRef} className="h-full w-full" />

            {mapError && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#1D1A16] p-8 text-center text-[#F5F0E6]">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C9A875]">
                    3D Terrain Unavailable
                  </p>
                  <p className="font-display mt-2 text-2xl">{mapError}</p>
                </div>
              </div>
            )}

            {!mapReady && !mapError && (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#1D1A16]/75">
                <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#C9A875]">
                  Loading Satellite Elevation Terrain...
                </p>
              </div>
            )}

            <div className="absolute left-3 right-14 top-3 z-20 flex flex-wrap items-center gap-2 sm:left-4 sm:top-4">
              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex items-center gap-1.5 border border-[#D8CEBD] bg-[#F5F0E6]/94 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#231F1A] backdrop-blur-sm transition-colors hover:bg-[#1D1A16] hover:text-[#F5F0E6]"
              >
                <RotateCcw className="h-3 w-3 text-[#A84A2F]" />
                <span>Reset Island View</span>
              </button>

              <button
                type="button"
                onClick={handleToggleTilt}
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
                onClick={handleToggleOrbit}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur-sm transition-colors ${
                  isOrbiting
                    ? 'border-[#A84A2F] bg-[#A84A2F] text-[#F5F0E6]'
                    : 'border-[#D8CEBD] bg-[#F5F0E6]/94 text-[#231F1A] hover:bg-[#ECE4D4]'
                }`}
              >
                <Orbit className="h-3 w-3" />
                <span>{isOrbiting ? 'Stop Orbit' : 'Auto Orbit'}</span>
              </button>
            </div>

            <AnimatePresence>
              {selectedLocation && (
                <motion.article
                  key={selectedLocation.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-3 left-3 right-3 z-20 max-w-[390px] border border-[#C9A875]/60 bg-[#F5F0E6]/95 text-[#231F1A] backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-auto"
                >
                  <div className="relative h-32 w-full overflow-hidden border-b border-[#D8CEBD] bg-[#1D1A16] sm:h-36">
                    <img
                      src={selectedLocation.image}
                      alt={selectedLocation.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16]/75 via-[#1D1A16]/20 to-transparent"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Close location placard"
                      className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center border border-[#F5F0E6]/35 bg-[#1D1A16]/75 text-[#F5F0E6] transition-colors hover:border-[#C9A875] hover:bg-[#A84A2F]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <div className="font-mono-tech absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-[9.5px] uppercase tracking-[0.16em] text-[#F5F0E6]">
                      <span>{selectedLocation.era}</span>
                      <span className="text-[#C9A875]">{selectedLocation.catalogId}</span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-display text-2xl font-medium leading-tight text-[#231F1A]">
                      {selectedLocation.name}
                    </h3>
                    <p className="font-mono-tech mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[9.5px] uppercase tracking-[0.12em] text-[#6B6255]">
                      <span className="inline-flex items-center gap-1 text-[#A84A2F]">
                        <MapPin className="h-3 w-3" />
                        {selectedLocation.district}
                      </span>
                      <span>·</span>
                      <span className="text-[#9A7B4F]">{selectedLocation.coordLabel}</span>
                    </p>
                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#6B6255]">
                      {selectedLocation.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleReadEntry(selectedLocation)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#1D1A16] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:bg-[#A84A2F]"
                      >
                        <span>Read Full Entry</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>

                      <a
                        href={`https://www.google.com/maps?q=${selectedLocation.lat},${selectedLocation.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 border border-[#231F1A]/40 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#231F1A] transition-colors hover:border-[#231F1A] hover:bg-[#ECE4D4]"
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
        </div>
      </div>
    </section>
  )
}
