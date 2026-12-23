'use client'

import { ArrowUp, Heart, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import { assetPath, NAV_LINKS, SITE_CONFIG } from '@/lib/site'
import { sound } from '@/lib/sound'
import { Picsel3DLogo, SpiceLogo, VesitLogo } from './brand'

const DEATH_MESSAGES = [
  'Steve was slain by a NullPointerException.',
  'Alex suffocated in unoptimized Docker containers.',
  'Builder fell from a high place (while deploying to production on Friday).',
  'Redstoner was blown up by a circular dependency.',
  'Player experienced kinetic energy while merging main branch.',
]

export function Footer() {
  const [deathIdx, setDeathIdx] = useState(0)

  const cycleDeathMessage = () => {
    sound.playClick()
    setDeathIdx((prev) => (prev + 1) % DEATH_MESSAGES.length)
  }

  const scrollToTop = () => {
    sound.playClick()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-[#131a26] text-white/85 overflow-visible">
      {/* Repeating Minecraft Oak Fence Breaker separating the page from the footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mt-12 h-12 w-full"
        style={{
          backgroundImage: `url(${assetPath('/picsel/oak-fence-tile.png')})`,
          backgroundRepeat: 'repeat-x',
          backgroundPosition: 'left bottom',
          backgroundSize: '48px 48px',
          imageRendering: 'pixelated',
          filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.72))',
        }}
      />
      <div className="h-1.5 w-full bg-[#3e2813] border-t border-[#5a3b1e] shadow-[0_2px_10px_rgba(0,0,0,0.65)]" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        <div className="grid lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Left Column: Branding */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <VesitLogo />
              <div className="h-6 w-px bg-white/20 hidden sm:block" />
              <SpiceLogo />
            </div>

            <p className="text-white/70 font-sans text-xs sm:text-sm leading-relaxed max-w-md mt-2">
              <strong className="text-white">PICSEL</strong> is an original Minecraft-themed hackathon platform
              conceived and hosted by the Department of MCA at VESIT, in collaboration with the SPICE student
              enhancement forum.
            </p>

            {/* Fun Minecraft Game Death Message Easter Egg */}
            <div
              onClick={cycleDeathMessage}
              className="mt-3 p-3 rounded bg-black/60 border border-white/10 text-xs font-pixel text-[#ff5722] cursor-pointer hover:border-[#ff5722] transition-colors max-w-md flex items-center justify-between"
              title="Click to cycle death message"
            >
              <span>{DEATH_MESSAGES[deathIdx]}</span>
              <span className="text-[10px] text-white/40 ml-2">CLICK</span>
            </div>
          </div>

          {/* Center Column: Quick Navigation */}
          <div className="lg:col-span-3">
            <p className="font-pixel text-xs text-[#ffdd59] uppercase tracking-wider mb-4">
              NAVIGATE REALM
            </p>
            <ul className="space-y-2 font-sans text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      sound.playClick()
                      const el = document.querySelector(link.href)
                      const target = (el?.closest('[data-sticky-root]') as HTMLElement | null) ?? el
                      target?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-white/70 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-[#77c73a] font-pixel text-[10px]">▸</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Guild Channels & Coordinates */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <p className="font-pixel text-xs text-[#ffdd59] uppercase tracking-wider mb-1">
              COMMUNITY GUILDS
            </p>
            <ul className="space-y-2 text-xs font-mono">
              <li className="flex items-center justify-between p-2 rounded bg-black/40 border border-white/5">
                <span className="text-white/80">Instagram:</span>
                <span className="text-[#ffdd59]">@spice_vesit</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-black/40 border border-white/5">
                <span className="text-white/80">Campus Location:</span>
                <span className="text-white/60">VESIT, Chembur, Mumbai</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-black/40 border border-white/5">
                <span className="text-white/80">Coordinates:</span>
                <span className="text-[#4dedf4]">19.0459° N, 72.8890° E</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={scrollToTop}
              className="mt-2 mc-btn-stone py-2 px-4 rounded font-pixel text-[10px] tracking-wider flex items-center justify-center gap-2 self-start cursor-pointer"
            >
              <ArrowUp className="size-3.5" />
              <span>RETURN TO TOP</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/50">
          <p>
            © 2026 PICSEL · VESIT-MCA & SPICE. Crafted with{' '}
            <Heart className="size-3.5 inline text-red-500 fill-red-500" /> for student builders.
          </p>
          <p className="text-[10px] text-white/40">
            Minecraft inspired theme · Educational student hackathon concept
          </p>
        </div>
      </div>
    </footer>
  )
}
