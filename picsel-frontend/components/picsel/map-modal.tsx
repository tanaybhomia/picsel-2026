'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Compass, X } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { assetPath } from '@/lib/site'
import { sound } from '@/lib/sound'
import { EndBlockIcon, GrassBlockIcon, NetherBlockIcon } from './brand'

interface MapModalProps {
  open: boolean
  onClose: () => void
  onTeleportToWorld?: (world: 'overworld' | 'nether' | 'the-end') => void
}

interface RealmPin {
  name: string
  fullName: string
  sector: string
  href: string
  world?: 'overworld' | 'nether' | 'the-end'
  x: string
  y: string
  color: string
  kind: 'spawn' | 'overworld' | 'nether' | 'end' | 'craft' | 'timeline' | 'prizes' | 'workshops' | 'judging'
}

const REALM_PINS: RealmPin[] = [
  {
    name: 'Overworld',
    fullName: 'World 1 · Overworld Plains',
    sector: 'Sector 02',
    href: '#worlds',
    world: 'overworld',
    x: '18%',
    y: '18%',
    color: '#77c73a',
    kind: 'overworld',
  },
  {
    name: 'Judging',
    fullName: 'Council of Elders · Judging',
    sector: 'Sector 06',
    href: '#judging',
    x: '50%',
    y: '18%',
    color: '#f59e0b',
    kind: 'judging',
  },
  {
    name: 'The End',
    fullName: 'World 3 · The End Void',
    sector: 'Sector 02',
    href: '#worlds',
    world: 'the-end',
    x: '82%',
    y: '18%',
    color: '#c084fc',
    kind: 'end',
  },
  {
    name: 'Workshops',
    fullName: 'Enchantment Guilds · Workshops',
    sector: 'Sector 05',
    href: '#workshops',
    x: '18%',
    y: '49%',
    color: '#e879f9',
    kind: 'workshops',
  },
  {
    name: 'Spawn Hub',
    fullName: 'Portal Sanctuary · Spawn Hub',
    sector: 'Sector 00',
    href: '#home',
    x: '50%',
    y: '49%',
    color: '#ffdd59',
    kind: 'spawn',
  },
  {
    name: 'Prizes',
    fullName: 'Diamond Vault · Prize Pool',
    sector: 'Sector 04',
    href: '#prizes',
    x: '82%',
    y: '49%',
    color: '#4dedf4',
    kind: 'prizes',
  },
  {
    name: 'About',
    fullName: 'Crafting Table · About PICSEL',
    sector: 'Sector 01',
    href: '#about',
    x: '18%',
    y: '80%',
    color: '#c4995f',
    kind: 'craft',
  },
  {
    name: 'Timeline',
    fullName: '24-Hour Expedition · Timeline',
    sector: 'Sector 03',
    href: '#timeline',
    x: '50%',
    y: '80%',
    color: '#5da433',
    kind: 'timeline',
  },
  {
    name: 'Nether',
    fullName: 'World 2 · Nether Crucible',
    sector: 'Sector 02',
    href: '#worlds',
    world: 'nether',
    x: '82%',
    y: '80%',
    color: '#ff5722',
    kind: 'nether',
  },
]

const EXTRA_OUTPOSTS = [
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'Register', href: '#register' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Team Village', href: '#team' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Quill Archive', href: '#wall-of-love' },
]

function PixelMarkerIcon({ kind }: { kind: RealmPin['kind'] }) {
  if (kind === 'overworld') return <GrassBlockIcon className="size-5" />
  if (kind === 'nether') return <NetherBlockIcon className="size-5" />
  if (kind === 'end') return <EndBlockIcon className="size-5" />
  if (kind === 'spawn') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-5">
        <rect x="7" y="1" width="2" height="14" fill="#3a220c" />
        <rect x="3" y="2" width="10" height="7" fill="#ffdd59" stroke="#3a220c" strokeWidth="1" />
        <rect x="5" y="4" width="6" height="3" fill="#e64326" />
      </svg>
    )
  }
  if (kind === 'prizes') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-5">
        <path fill="#0f5c6b" d="M5 2h6l3 4-6 8-6-8z" />
        <path fill="#4dedf4" d="M6 3h4l2 3-4 6-4-6z" />
        <path fill="#d4feff" d="M6 4h2l1 2-2 3-2-3z" />
      </svg>
    )
  }
  if (kind === 'craft') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-5">
        <rect width="16" height="16" fill="#70441e" />
        <rect x="1" y="1" width="14" height="5" fill="#b7874b" />
        <rect x="3" y="2" width="3" height="3" fill="#3a220c" />
        <rect x="10" y="2" width="3" height="3" fill="#3a220c" />
        <rect x="2" y="8" width="5" height="6" fill="#8f5a29" />
        <rect x="9" y="8" width="5" height="6" fill="#8f5a29" />
      </svg>
    )
  }
  if (kind === 'workshops') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-5">
        <rect x="1" y="8" width="14" height="7" fill="#2d2b38" />
        <rect x="1" y="6" width="14" height="3" fill="#a82828" />
        <rect x="4" y="2" width="8" height="4" fill="#ecd6a8" />
        <rect x="6" y="3" width="4" height="2" fill="#9c38cf" />
      </svg>
    )
  }
  if (kind === 'timeline') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-5">
        <rect x="2" y="2" width="12" height="12" rx="2" fill="#ffdd59" stroke="#5c3b09" strokeWidth="1.5" />
        <rect x="7" y="4" width="2" height="4" fill="#2c1d07" />
        <rect x="7" y="7" width="4" height="2" fill="#2c1d07" />
      </svg>
    )
  }
  // judging
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-5">
      <path fill="#f59e0b" d="M8 1l2 5h5l-4 3 1.5 5L8 11l-4.5 3L5 9 1 6h5z" />
      <rect x="6" y="6" width="4" height="4" fill="#fef08a" />
    </svg>
  )
}

export function MapModal({ open, onClose, onTeleportToWorld }: MapModalProps) {
  const [hoveredPin, setHoveredPin] = useState<RealmPin>(REALM_PINS[4])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        sound.playClick()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  const navigateTo = (href: string, world?: 'overworld' | 'nether' | 'the-end') => {
    sound.playPortalWarp()
    onClose()

    if (world && onTeleportToWorld) {
      onTeleportToWorld(world)
    }

    const el = document.querySelector(href)
    const target = (el?.closest('[data-sticky-root]') as HTMLElement | null) ?? el
    if (target) {
      setTimeout(() => {
        if (href === '#home' && target instanceof HTMLElement) {
          window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' })
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
  }

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            sound.playClick()
            onClose()
          }
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="realm-map-title"
          className="relative w-full max-w-3xl rounded-xl border-4 border-[#3a230e] bg-[#2a1c10] p-4 text-[#f5e7c6] shadow-[inset_2px_2px_0_#7d532a,0_24px_60px_rgba(0,0,0,0.9)] sm:p-6"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              onClose()
            }}
            aria-label="Close map"
            className="mc-btn-stone absolute right-4 top-4 rounded p-2 cursor-pointer"
          >
            <X className="size-4" />
          </button>

          {/* Cartography Table Title Header */}
          <div className="mb-4 flex items-center gap-3 border-b-2 border-[#5b3b1e] pb-3 pr-12">
            <div className="grid size-10 shrink-0 place-items-center rounded border-2 border-[#3a230e] bg-[#b5874c]">
              <Compass className="size-5 text-[#231407]" />
            </div>
            <div>
              <h2 id="realm-map-title" className="font-pixel text-xs tracking-wide text-[#ffdd59] sm:text-sm">
                CARTOGRAPHY TABLE · REALM MAP
              </h2>
              <p className="mt-1 font-mono text-[10px] text-[#d6be92]">
                COORDS: 19.0459° N, 72.8890° E · VESIT CAMPUS, MUMBAI
              </p>
            </div>
          </div>

          {/* Authentic Minecraft Explorer Map Canvas */}
          <div className="relative h-[330px] w-full overflow-hidden rounded-lg border-4 border-[#5b3b1e] bg-[#cbb07a] shadow-inner sm:h-[390px]">
            <Image
              src={assetPath('/picsel/minecraft-map.webp')}
              alt=""
              fill
              sizes="(max-width: 768px) 95vw, 720px"
              className="object-cover object-center opacity-95 [image-rendering:pixelated]"
            />
            {/* Balanced dark scrim so map markers & labels are crisp and easy to read */}
            <div className="pointer-events-none absolute inset-0 bg-[#0d0a06]/42" />

            {/* Dotted Explorer Trail connecting the 3×3 map grid */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full opacity-55"
            >
              <path
                d="M18 18 L50 18 L82 18 L82 49 L50 49 L18 49 L18 80 L50 80 L82 80"
                fill="none"
                stroke="#ffdd59"
                strokeWidth="0.7"
                strokeDasharray="1.8 2.2"
              />
            </svg>

            {/* Compass Rose */}
            <div className="pointer-events-none absolute right-3 top-3 rounded border border-[#5b3b1e]/80 bg-[#f0dcb0]/95 px-2 py-1 text-center font-pixel text-[8px] leading-tight text-[#2c1907] shadow">
              ▲ N
            </div>

            {/* Pixel Waypoint Markers (Spaced cleanly in 3x3 — zero overlaps) */}
            {REALM_PINS.map((pin) => {
              const isSelected = hoveredPin.name === pin.name
              return (
                <button
                  key={pin.name}
                  type="button"
                  onMouseEnter={() => setHoveredPin(pin)}
                  onFocus={() => setHoveredPin(pin)}
                  onClick={() => navigateTo(pin.href, pin.world)}
                  style={{ left: pin.x, top: pin.y }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none cursor-pointer"
                >
                  <div
                    className={`flex size-9 items-center justify-center rounded border-2 border-[#0e0904] bg-[#141720] shadow-[0_6px_14px_rgba(0,0,0,0.85)] transition-colors sm:size-10 ${
                      isSelected ? 'ring-2 ring-[#ffdd59]' : 'group-hover:ring-2 group-hover:ring-white/85'
                    }`}
                  >
                    <PixelMarkerIcon kind={pin.kind} />
                  </div>
                  <span
                    className="mt-1.5 whitespace-nowrap rounded border-2 border-[#0b0d13] bg-[#0b0d13]/95 px-2.5 py-0.5 font-pixel text-[9px] tracking-wide shadow-[0_4px_12px_rgba(0,0,0,0.9)] sm:text-[10px]"
                    style={{ color: isSelected ? '#ffdd59' : '#f8fafc' }}
                  >
                    {pin.name}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Fixed-Height Hovered Waypoint Inspector (prevents modal jumping) */}
          <div className="mt-4 rounded-lg border-2 border-[#4d3214] bg-[#18120c] p-3.5">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <span className="block font-mono text-[9px] uppercase tracking-wider text-[#ffdd59]">
                  {hoveredPin.sector}
                </span>
                <p className="truncate font-pixel text-[10px] text-white sm:text-xs">{hoveredPin.fullName}</p>
              </div>
              <span className="hidden shrink-0 font-mono text-[10px] text-white/60 sm:inline">
                Click marker to warp
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-2.5">
              <span className="mr-1 font-mono text-[9px] uppercase tracking-wider text-white/50">
                More stops:
              </span>
              {EXTRA_OUTPOSTS.map((stop) => (
                <button
                  key={stop.href}
                  type="button"
                  onClick={() => navigateTo(stop.href)}
                  className="rounded border border-white/20 bg-black/55 px-2.5 py-1 font-pixel text-[8px] text-white/85 transition-colors hover:border-[#ffdd59] hover:text-[#ffdd59] cursor-pointer"
                >
                  {stop.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
