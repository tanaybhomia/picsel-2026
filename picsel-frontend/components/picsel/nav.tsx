'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS } from '@/lib/site'
import { sound } from '@/lib/sound'
import { MinecraftMapIcon, SpiceLogo, VesitLogo } from './brand'

interface NavProps {
  onOpenMap?: () => void
  onOpenRegister?: () => void
  onReplayCutscene?: () => void
}

export function Nav({ onOpenMap, onOpenRegister }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [inWelcome, setInWelcome] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const homeEl = document.getElementById('home')
      const threshold = homeEl ? Math.max(200, homeEl.offsetTop - 96) : window.innerHeight * 0.75
      setInWelcome(window.scrollY < threshold)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''))
    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + 200
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        const anchor = (el?.closest('[data-sticky-root]') as HTMLElement | null) ?? el
        if (anchor && anchor.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScrollSpy, { passive: true })
    return () => window.removeEventListener('scroll', handleScrollSpy)
  }, [])

  const handleNavClick = (href: string) => {
    sound.playClick()
    setMobileOpen(false)
    const el = document.querySelector(href)
    const anchor = (el?.closest('[data-sticky-root]') as HTMLElement | null) ?? el
    if (anchor) {
      if (href === '#home' && anchor instanceof HTMLElement) {
        window.scrollTo({ top: anchor.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' })
      } else {
        anchor.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      <header
        aria-hidden={inWelcome && !mobileOpen}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          inWelcome && !mobileOpen ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
        } ${
          scrolled || mobileOpen
            ? 'bg-[#0f121a]/92 backdrop-blur-md border-b-2 border-black shadow-lg py-2.5 sm:py-3'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-3 sm:py-4'
        }`}
      >
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Clean Compact VESIT & SPICE Logos */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('#home')
            }}
            className="flex shrink-0 items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#77c73a]"
          >
            <VesitLogo compact />
            <span aria-hidden="true" className="h-6 w-px bg-white/20" />
            <SpiceLogo compact />
          </a>

          {/* Center: Single-Line Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-7 whitespace-nowrap">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }}
                    className={`relative whitespace-nowrap font-sans text-xs tracking-wide transition-colors py-1 ${
                      isActive
                        ? 'text-[#f5cd2f] font-semibold'
                        : 'text-white/80 hover:text-white font-normal'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#f5cd2f] shadow-[0_0_8px_#f5cd2f]"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right: Register CTA & Mobile Menu */}
          <div className="flex shrink-0 items-center gap-3">
            {onOpenRegister && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick()
                  onOpenRegister()
                }}
                className="hidden lg:inline-flex mc-btn-wood px-4 py-2 font-pixel text-[10px] uppercase tracking-wider rounded whitespace-nowrap cursor-pointer"
              >
                REGISTER
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => {
                sound.playClick()
                setMobileOpen(!mobileOpen)
              }}
              aria-expanded={mobileOpen}
              aria-label="Toggle mobile menu"
              className="p-2 rounded bg-black/50 border border-white/20 text-white lg:hidden"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t-2 border-black bg-[#10131b]/98 px-6 py-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-4 flex items-center justify-between pb-3 border-b border-white/10">
                <SpiceLogo compact />
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick()
                    onOpenMap?.()
                    setMobileOpen(false)
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 bg-black/60 rounded border border-white/20 text-xs font-pixel text-[#ffdd59]"
                >
                  <MinecraftMapIcon className="size-4" />
                  OPEN MAP
                </button>
              </div>

              <ul className="flex flex-col gap-3 font-sans">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(link.href)
                      }}
                      className="flex items-center justify-between py-2.5 text-sm uppercase tracking-wider text-white/90 hover:text-[#f5cd2f] border-b border-white/5"
                    >
                      <span>{link.label}</span>
                      <span className="font-pixel text-[10px] text-white/40">→</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick()
                    setMobileOpen(false)
                    onOpenRegister?.()
                  }}
                  className="w-full mc-btn-wood py-3 text-center font-pixel text-xs tracking-wider uppercase rounded"
                >
                  ▶ REGISTER FOR PICSEL
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Persistent Floating Bottom-Right Realm Map Button (visible across all content pages) */}
      {onOpenMap && (
        <div
          className={`fixed bottom-5 right-5 z-40 transition-all duration-300 ${
            inWelcome ? 'translate-y-4 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              onOpenMap()
            }}
            aria-label="Open Realm Map"
            title="Open Realm Map"
            className="group flex items-center gap-2.5 rounded-xl border-2 border-[#704b20] bg-[#161922]/95 px-3.5 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.75)] backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:border-[#ffdd59] active:translate-y-0 cursor-pointer"
          >
            <MinecraftMapIcon className="size-6 transition-transform group-hover:scale-110" />
            <span className="font-pixel text-[10px] tracking-wider text-[#ffdd59]">MAP</span>
          </button>
        </div>
      )}
    </>
  )
}
