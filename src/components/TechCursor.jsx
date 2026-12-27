import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]'

export default function TechCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)
  const trailCanvasRef = useRef(null)
  const sparksRef = useRef([])
  const lastPosRef = useRef({ x: -100, y: -100, ready: false })

  const pointerX = useMotionValue(-100)
  const pointerY = useMotionValue(-100)
  const smoothX = useSpring(pointerX, { stiffness: 760, damping: 42, mass: 0.25 })
  const smoothY = useSpring(pointerY, { stiffness: 760, damping: 42, mass: 0.25 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => {
      setEnabled(mq.matches)
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active')
      return undefined
    }

    document.body.classList.add('custom-cursor-active')

    const canvas = trailCanvasRef.current
    const ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null
    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0

    const resize = () => {
      if (!canvas || !ctx) return
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const spawnSparks = (x, y, vx, vy) => {
      const speed = Math.hypot(vx, vy)
      const count = Math.min(4, Math.max(1, Math.floor(speed / 9)))
      for (let i = 0; i < count; i += 1) {
        if (sparksRef.current.length > 52) {
          sparksRef.current.shift()
        }
        sparksRef.current.push({
          x: x + (Math.random() - 0.5) * 4,
          y: y + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 0.65 - vx * 0.04,
          vy: (Math.random() - 0.5) * 0.55 - 0.35 - vy * 0.04,
          r: 0.9 + Math.random() * 1.5,
          life: 1,
          decay: 0.028 + Math.random() * 0.024,
          gold: Math.random() > 0.45,
        })
      }
    }

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') {
        setEnabled(false)
        return
      }
      const x = e.clientX
      const y = e.clientY
      pointerX.set(x)
      pointerY.set(y)
      setVisible(true)

      if (lastPosRef.current.ready) {
        const dx = x - lastPosRef.current.x
        const dy = y - lastPosRef.current.y
        if (Math.hypot(dx, dy) > 2.5) {
          spawnSparks(x, y, dx, dy)
        }
      }
      lastPosRef.current = { x, y, ready: true }

      const target = e.target
      if (target instanceof Element && target.closest(INTERACTIVE_SELECTOR)) {
        setHovering(true)
      } else {
        setHovering(false)
      }
    }

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return
      setPressed(true)
      spawnSparks(e.clientX, e.clientY, 0, -14)
    }

    const onPointerUp = () => setPressed(false)
    const onPointerLeave = () => setVisible(false)
    const onPointerEnter = () => setVisible(true)

    const tick = () => {
      if (ctx) {
        ctx.clearRect(0, 0, width, height)
        ctx.globalCompositeOperation = 'lighter'

        const list = sparksRef.current
        for (let i = list.length - 1; i >= 0; i -= 1) {
          const s = list[i]
          s.x += s.vx
          s.y += s.vy
          s.vy -= 0.015
          s.life -= s.decay

          if (s.life <= 0) {
            list.splice(i, 1)
            continue
          }

          const radius = s.r * (0.4 + s.life * 0.9)
          const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, radius * 3.1)
          if (s.gold) {
            grad.addColorStop(0, `rgba(255, 224, 158, ${s.life * 0.85})`)
            grad.addColorStop(0.45, `rgba(212, 161, 90, ${s.life * 0.45})`)
            grad.addColorStop(1, 'rgba(212, 161, 90, 0)')
          } else {
            grad.addColorStop(0, `rgba(255, 160, 88, ${s.life * 0.9})`)
            grad.addColorStop(0.4, `rgba(255, 77, 0, ${s.life * 0.52})`)
            grad.addColorStop(1, 'rgba(255, 77, 0, 0)')
          }
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(s.x, s.y, radius * 3.1, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.globalCompositeOperation = 'source-over'
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.addEventListener('mouseleave', onPointerLeave)
    document.addEventListener('mouseenter', onPointerEnter)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('mouseleave', onPointerLeave)
      document.removeEventListener('mouseenter', onPointerEnter)
    }
  }, [enabled, pointerX, pointerY])

  if (!enabled) return null

  const scale = pressed ? 0.86 : hovering ? 1.2 : 1

  return (
    <>
      <canvas
        ref={trailCanvasRef}
        className="pointer-events-none fixed inset-0 z-[120]"
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[130]"
        style={{ x: smoothX, y: smoothY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.14 }}
        aria-hidden="true"
      >
        <motion.div
          animate={{ scale }}
          transition={{ type: 'spring', stiffness: 460, damping: 28 }}
          style={{ transformOrigin: '2px 2px' }}
          className="-ml-[2px] -mt-[2px] drop-shadow-[0_4px_12px_rgba(255,77,0,0.42)]"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <defs>
              <linearGradient id="lv-cursor-orange" x1="2" y1="2" x2="15" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFB067" />
                <stop offset="42%" stopColor="#FF4D00" />
                <stop offset="100%" stopColor="#8F2800" />
              </linearGradient>
              <linearGradient id="lv-cursor-obsidian" x1="8" y1="6" x2="22" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3B3B45" />
                <stop offset="55%" stopColor="#141418" />
                <stop offset="100%" stopColor="#070709" />
              </linearGradient>
              <linearGradient id="lv-cursor-rim" x1="2" y1="2" x2="22" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFE1A8" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#D4A15A" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#FF4D00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            <path d="M2 2L9.4 24.4L13.1 15.2L2 2Z" fill="url(#lv-cursor-orange)" />
            <path d="M2 2L13.1 15.2L22.6 13.3L2 2Z" fill="url(#lv-cursor-obsidian)" />
            <path
              d="M2 2L9.4 24.4L13.1 15.2L22.6 13.3L2 2Z"
              stroke="url(#lv-cursor-rim)"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path
              d="M2 2L13.1 15.2"
              stroke="rgba(255,235,205,0.65)"
              strokeWidth="0.7"
              strokeLinecap="round"
            />
            <circle cx="2.6" cy="2.6" r="1.4" fill="#FFE0A6" />
          </svg>
        </motion.div>
      </motion.div>
    </>
  )
}
