'use client'

import { ReactNode } from 'react'

interface StickyPageProps {
  children: ReactNode
  zIndex: number
  className?: string
  /** Set true for self-sized hero sections (Welcome, Portal Hub). */
  passThrough?: boolean
}

/**
 * Full-viewport section wrapper tagged with `data-sticky-root="true"` so
 * programatic navigation and full-section snap scrolling align flush edge-to-edge
 * with zero vertical gaps between pages.
 */
export function StickyPage({
  children,
  zIndex,
  className = '',
  passThrough = false,
}: StickyPageProps) {
  if (passThrough) {
    return (
      <div data-sticky-root="true" className={`relative ${className}`} style={{ zIndex }}>
        {children}
      </div>
    )
  }

  return (
    <div data-sticky-root="true" className={`relative flex min-h-[100svh] flex-col ${className}`} style={{ zIndex }}>
      {children}
    </div>
  )
}
