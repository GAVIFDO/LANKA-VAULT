import { useCallback, useEffect, useRef, useState } from 'react'

export function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState(ids[0] || 'overview')
  const lockRef = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < lockRef.current) return
      const marker = window.scrollY + window.innerHeight * 0.34
      let current = ids[0] || 'overview'

      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= marker) current = id
      }

      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  const goTo = useCallback((sectionId, targetId = sectionId) => {
    lockRef.current = Date.now() + 900
    setActiveId(sectionId)
    const el = document.getElementById(targetId)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return { activeId, goTo }
}
