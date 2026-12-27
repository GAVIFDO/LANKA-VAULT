import { useEffect, useRef } from 'react'

function createParticle(width, height, layer) {
  if (layer === 0) {
    return {
      layer,
      x: Math.random() * width,
      y: Math.random() * height,
      r: 18 + Math.random() * 26,
      vy: -(0.08 + Math.random() * 0.14),
      vx: (Math.random() - 0.5) * 0.12,
      swayAmp: 0.18 + Math.random() * 0.25,
      swaySpeed: 0.00035 + Math.random() * 0.00045,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.045 + Math.random() * 0.06,
      flickerSpeed: 0.0007 + Math.random() * 0.0008,
      hue: Math.random() > 0.4 ? '255, 77, 0' : '212, 161, 90',
      parallax: -0.022,
    }
  }

  if (layer === 1) {
    return {
      layer,
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 2.4,
      vy: -(0.32 + Math.random() * 0.52),
      vx: (Math.random() - 0.5) * 0.28,
      swayAmp: 0.28 + Math.random() * 0.42,
      swaySpeed: 0.0009 + Math.random() * 0.0011,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.42 + Math.random() * 0.42,
      flickerSpeed: 0.0025 + Math.random() * 0.003,
      hue: Math.random() > 0.28 ? '255, 92, 18' : '255, 164, 72',
      parallax: 0.032,
    }
  }

  return {
    layer,
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.65 + Math.random() * 1.15,
    vy: -(0.18 + Math.random() * 0.34),
    vx: (Math.random() - 0.5) * 0.36,
    swayAmp: 0.22 + Math.random() * 0.35,
    swaySpeed: 0.0014 + Math.random() * 0.0018,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.35 + Math.random() * 0.5,
    flickerSpeed: 0.0055 + Math.random() * 0.006,
    hue: Math.random() > 0.35 ? '212, 161, 90' : '255, 212, 138',
    parallax: 0.056,
  }
}

function buildParticles(width, height) {
  const isMobile = width < 768
  const counts = isMobile ? [8, 16, 16] : [18, 34, 38]
  const list = []
  counts.forEach((count, layer) => {
    for (let i = 0; i < count; i += 1) {
      list.push(createParticle(width, height, layer))
    }
  })
  return list
}

export default function AmbientCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return undefined

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let prefersReduced = reducedMotionQuery.matches

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles = buildParticles(width, height)

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 }
    let rafId = 0

    const resize = () => {
      const prevMobile = width < 768
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (prevMobile !== width < 768) {
        particles = buildParticles(width, height)
      }
    }

    const onPointerMove = (e) => {
      mouse.targetX = (e.clientX / Math.max(width, 1) - 0.5) * 60
      mouse.targetY = (e.clientY / Math.max(height, 1) - 0.5) * 44
    }

    const onReducedChange = (e) => {
      prefersReduced = e.matches
    }

    resize()

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'

      mouse.x += (mouse.targetX - mouse.x) * 0.045
      mouse.y += (mouse.targetY - mouse.y) * 0.045

      const motionScale = prefersReduced ? 0.12 : 1

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.x += (p.vx + Math.sin(time * p.swaySpeed + p.phase) * p.swayAmp) * motionScale
        p.y += p.vy * motionScale

        if (p.y < -p.r * 2.5) {
          p.y = height + p.r * 2
          p.x = Math.random() * width
        }
        if (p.x < -p.r * 2.5) p.x = width + p.r * 2
        if (p.x > width + p.r * 2.5) p.x = -p.r * 2

        const flicker =
          p.layer === 2
            ? 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * p.flickerSpeed + p.phase * 2.1))
            : 0.72 + 0.28 * Math.sin(time * p.flickerSpeed + p.phase)

        const drawX = p.x + mouse.x * p.parallax
        const drawY = p.y + mouse.y * p.parallax
        const alpha = p.alpha * flicker

        if (p.layer === 0) {
          const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, p.r)
          grad.addColorStop(0, `rgba(${p.hue}, ${alpha * 1.1})`)
          grad.addColorStop(0.45, `rgba(${p.hue}, ${alpha * 0.42})`)
          grad.addColorStop(1, `rgba(${p.hue}, 0)`)
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(drawX, drawY, p.r, 0, Math.PI * 2)
          ctx.fill()
        } else if (p.layer === 1) {
          const halo = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, p.r * 4.4)
          halo.addColorStop(0, `rgba(255, 224, 178, ${alpha * 0.9})`)
          halo.addColorStop(0.28, `rgba(${p.hue}, ${alpha * 0.58})`)
          halo.addColorStop(1, `rgba(${p.hue}, 0)`)
          ctx.fillStyle = halo
          ctx.beginPath()
          ctx.arc(drawX, drawY, p.r * 4.4, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = `rgba(255, 240, 210, ${Math.min(1, alpha * 1.15)})`
          ctx.beginPath()
          ctx.arc(drawX, drawY, p.r * 0.58, 0, Math.PI * 2)
          ctx.fill()
        } else {
          const glow = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, p.r * 3.2)
          glow.addColorStop(0, `rgba(${p.hue}, ${alpha})`)
          glow.addColorStop(1, `rgba(${p.hue}, 0)`)
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(drawX, drawY, p.r * 3.2, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.globalCompositeOperation = 'source-over'
      rafId = window.requestAnimationFrame(drawFrame)
    }

    rafId = window.requestAnimationFrame(drawFrame)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    reducedMotionQuery.addEventListener('change', onReducedChange)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      reducedMotionQuery.removeEventListener('change', onReducedChange)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -left-36 -top-36 h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(212,161,90,0.09) 0%, rgba(255,77,0,0.03) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-44 -right-32 h-[600px] w-[600px] rounded-full blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,77,0,0.12) 0%, rgba(212,161,90,0.035) 48%, transparent 74%)',
        }}
      />
      <div
        className="absolute right-[8%] top-[10%] h-[340px] w-[340px] rounded-full blur-[110px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,77,0,0.05) 0%, transparent 70%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="obsidian-grain absolute inset-0" />
    </div>
  )
}
