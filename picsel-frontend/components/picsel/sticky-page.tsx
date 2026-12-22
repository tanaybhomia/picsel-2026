'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'

interface StickyPageProps {
  children: ReactNode
  zIndex: number
  className?: string
  /** Set true for sections with internal multi-screen sticky height (e.g. HeroPortals). */
  passThrough?: boolean
}

/**
 * Layers each major section like a sticky full-viewport page deck.
 * Computes `top = min(0, viewportHeight - sectionHeight)` via ResizeObserver
 * so short sections pin at `top: 0` while taller sections scroll completely
 * before pinning at their bottom edge as the next section rises over them.
 */
export function StickyPage({ children, zIndex, className = '', passThrough = false }: StickyPageProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const [stickyTop, setStickyTop] = useState(0)

  useEffect(() => {
    if (passThrough) return
    const el = panelRef.current
    if (!el) return

    const updateTop = () => {
      const vh = window.innerHeight
      const sh = el.offsetHeight
      setStickyTop(Math.min(0, vh - sh))
    }

    const observer = new ResizeObserver(updateTop)
    observer.observe(el)
    window.addEventListener('resize', updateTop, { passive: true })
    updateTop()

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateTop)
    }
  }, [passThrough])

  if (passThrough) {
    return (
      <div data-sticky-root="true" className={`relative ${className}`} style={{ zIndex }}>
        {children}
      </div>
    )
  }

  return (
    <div data-sticky-root="true" className={`relative ${className}`} style={{ zIndex }}>
      <div
        ref={panelRef}
        className="sm:sticky transform-gpu will-change-transform min-h-[100svh] bg-[#0b0d13] shadow-[0_-28px_70px_rgba(0,0,0,0.88)]"
        style={{ top: stickyTop }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-12 h-12 bg-gradient-to-b from-transparent to-[#0b0d13]/90"
        />
        {children}
      </div>
    </div>
  )
}
