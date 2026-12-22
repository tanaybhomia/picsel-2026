'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Compass, MapPin, X } from 'lucide-react'
import React from 'react'
import { sound } from '@/lib/sound'

interface MapModalProps {
  open: boolean
  onClose: () => void
  onTeleportToWorld?: (world: 'overworld' | 'nether' | 'the-end') => void
}

const REALM_PINS = [
  { name: 'Spawn Point (Hub)', sector: 'Sector 00', href: '#home', x: '50%', y: '48%', color: '#ffd700', icon: '📍' },
  { name: 'Overworld Plains', sector: 'Sector 02', href: '#worlds', world: 'overworld', x: '22%', y: '32%', color: '#5da433', icon: '🌾' },
  { name: 'Nether Crucible', sector: 'Sector 02', href: '#worlds', world: 'nether', x: '78%', y: '68%', color: '#ff5722', icon: '🔥' },
  { name: 'The End Void', sector: 'Sector 02', href: '#worlds', world: 'the-end', x: '82%', y: '28%', color: '#c084fc', icon: '🌌' },
  { name: 'Crafting Table (About)', sector: 'Sector 01', href: '#about', x: '35%', y: '62%', color: '#a0703c', icon: '🔨' },
  { name: 'Quest Timeline', sector: 'Sector 03', href: '#timeline', x: '50%', y: '75%', color: '#4cb000', icon: '⏳' },
  { name: 'The Dungeon Vault (Prizes)', sector: 'Sector 04', href: '#prizes', x: '68%', y: '40%', color: '#4dedf4', icon: '🏆' },
  { name: 'Enchantment Guilds', sector: 'Sector 05', href: '#workshops', x: '30%', y: '45%', color: '#e056fd', icon: '🔮' },
  { name: 'Council of Elders (Rubric)', sector: 'Sector 06', href: '#judging', x: '60%', y: '20%', color: '#f0932b', icon: '⚖️' },
]

export function MapModal({ open, onClose, onTeleportToWorld }: MapModalProps) {
  if (!open) return null

  const handlePinClick = (pin: (typeof REALM_PINS)[0]) => {
    sound.playPortalWarp()
    onClose()

    if (pin.world && onTeleportToWorld) {
      onTeleportToWorld(pin.world as 'overworld' | 'nether' | 'the-end')
    }

    const el = document.querySelector(pin.href)
    const target = (el?.closest('[data-sticky-root]') as HTMLElement | null) ?? el
    if (target) {
      setTimeout(() => {
        if (pin.href === '#home' && target instanceof HTMLElement) {
          window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' })
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full max-w-3xl rounded-xl border-4 border-[#5b3b1e] bg-[#cbb07a] p-5 sm:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.85)] text-[#3e240a]"
          style={{
            backgroundImage: `
              radial-gradient(#b89b65 15%, transparent 16%),
              linear-gradient(180deg, #d8bc88 0%, #c4a771 100%)
            `,
            backgroundSize: '16px 16px, 100% 100%',
          }}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              onClose()
            }}
            className="absolute top-4 right-4 p-2 rounded bg-[#704b25] text-white hover:bg-[#5b3b1e] transition-colors"
          >
            <X className="size-5" />
            <span className="sr-only">Close map</span>
          </button>

          {/* Map Title Header */}
          <div className="flex items-center gap-3 border-b-2 border-[#825e37] pb-3 mb-6">
            <Compass className="size-6 text-[#704b25] animate-spin-slow" />
            <div>
              <h2 className="font-pixel text-sm sm:text-base text-[#3e240a] tracking-wide">
                TRI-DIMENSIONAL REALM MAP
              </h2>
              <p className="font-mono text-[10px] text-[#5b3b1e]">
                COORDINATES: 19.0459° N, 72.8890° E · VESIT CAMPUS
              </p>
            </div>
          </div>

          {/* Isometric / Cartographic Map Canvas */}
          <div className="relative w-full h-[320px] sm:h-[420px] rounded-lg border-2 border-[#704b25] bg-[#dfc698] overflow-hidden shadow-inner">
            {/* Grid Lines */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: 'linear-gradient(#704b25 1px, transparent 1px), linear-gradient(90deg, #704b25 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />

            {/* Compass Rose */}
            <div className="absolute top-4 right-4 opacity-40 font-pixel text-[10px] text-[#704b25] pointer-events-none text-center">
              ▲ N
              <br />
              W ✦ E
              <br />
              ▼ S
            </div>

            {/* Interactive Pins */}
            {REALM_PINS.map((pin) => (
              <button
                key={pin.name}
                type="button"
                onClick={() => handlePinClick(pin)}
                style={{ left: pin.x, top: pin.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center focus:outline-none cursor-pointer"
              >
                <div
                  className="size-8 rounded-full border-2 border-black flex items-center justify-center text-sm shadow-md transition-colors group-hover:ring-2 group-hover:ring-white"
                  style={{ backgroundColor: pin.color }}
                >
                  <span>{pin.icon}</span>
                </div>
                <div className="mt-1 bg-black/90 text-white font-pixel text-[9px] px-2 py-0.5 rounded border border-white/20 whitespace-nowrap shadow-lg group-hover:bg-[#3e240a] transition-colors">
                  {pin.name}
                </div>
              </button>
            ))}
          </div>

          {/* Map Footer Directive */}
          <div className="mt-4 pt-3 border-t-2 border-[#825e37] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#4b2d0d] gap-2">
            <span>Click any outpost icon to fast-travel via warp portal.</span>
            <span className="font-pixel text-[10px] text-[#2c1704]">
              SPICE & VESIT-MCA CARTOGRAPHY
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
