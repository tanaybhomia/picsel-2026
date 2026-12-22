'use client'

import React from 'react'
import Image from 'next/image'
import { assetPath } from '@/lib/site'

/** VESIT-MCA Logo */
export function VesitLogo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${className || ''}`}>
      <div className="relative flex h-10 w-8 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white/95 p-0.5 shadow-sm sm:h-11 sm:w-9">
        <Image
          src={assetPath('/picsel/vesit-logo.png')}
          alt="VESIT — Vivekanand Education Society's Institute of Technology"
          width={64}
          height={96}
          className="size-full object-contain"
        />
      </div>
      {!compact && (
        <div className="flex flex-col text-left leading-none">
          <span className="font-pixel text-[11px] sm:text-[12px] font-bold text-white tracking-wide whitespace-nowrap">
            VESIT-MCA
          </span>
          <span className="text-[9px] sm:text-[10px] text-white/70 font-sans tracking-tight mt-0.5 max-w-[190px] truncate sm:max-w-none">
            Vivekanand Education Society&apos;s Institute of Technology
          </span>
        </div>
      )}
    </div>
  )
}

/** SPICE Committee Logo */
export function SpiceLogo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${className || ''}`}>
      <Image
        src={assetPath('/picsel/spice-logo.png')}
        alt="SPICE — Students' Personality, Intellect and Creativity Enhancement"
        width={96}
        height={88}
        className="h-10 w-auto shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:h-11"
      />
      {!compact && (
        <div className="flex flex-col text-left leading-none">
          <span className="font-pixel text-[11px] font-bold text-[#9dcc60] tracking-wide whitespace-nowrap">
            SPICE
          </span>
          <span className="text-[9px] text-white/70 font-sans tracking-tight mt-0.5 hidden md:inline">
            Students&apos; Personality, Intellect and Creativity Enhancement
          </span>
        </div>
      )}
    </div>
  )
}

/** Official 3D Minecraft PICSEL Wordmark Title */
export function Picsel3DLogo({ className }: { className?: string }) {
  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className || ''}`}>
      <Image
        src={assetPath('/picsel/main-title.png')}
        alt="PICSEL"
        width={2085}
        height={461}
        priority
        className="h-auto w-[min(82vw,420px)] object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.85)]"
      />

      {/* Subtitle Badge: THREE WORLDS. ONE BIG IDEA. */}
      <div className="mt-2.5 inline-flex items-center gap-2 px-3 py-1 bg-black/65 backdrop-blur-md rounded border border-white/15">
        <span className="font-pixel text-[10px] sm:text-[13px] tracking-[0.25em] text-[#ffdd59] mc-text-shadow">
          THREE WORLDS. ONE BIG IDEA.
        </span>
      </div>
    </div>
  )
}

/** Minecraft Pixel Icons */
export function GrassBlockIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none">
      <rect width="16" height="6" fill="#74bf34" />
      <rect y="6" width="16" height="10" fill="#855328" />
      <rect x="2" y="6" width="3" height="2" fill="#74bf34" />
      <rect x="8" y="6" width="2" height="3" fill="#74bf34" />
      <rect x="13" y="6" width="2" height="2" fill="#74bf34" />
      <rect x="4" y="9" width="3" height="3" fill="#683e1c" />
      <rect x="11" y="11" width="3" height="3" fill="#9e6939" />
    </svg>
  )
}

export function NetherBlockIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none">
      <rect width="16" height="16" fill="#751e18" />
      <rect x="1" y="1" width="5" height="4" fill="#a02920" />
      <rect x="8" y="2" width="6" height="5" fill="#4d120d" />
      <rect x="2" y="8" width="5" height="6" fill="#c4382d" />
      <rect x="9" y="9" width="6" height="5" fill="#a02920" />
      <rect x="6" y="5" width="4" height="4" fill="#ff5722" />
    </svg>
  )
}

export function EndBlockIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none">
      <rect width="16" height="16" fill="#301548" />
      <rect x="2" y="2" width="4" height="4" fill="#a855f7" />
      <rect x="9" y="3" width="5" height="5" fill="#6b21a8" />
      <rect x="3" y="9" width="5" height="5" fill="#c084fc" />
      <rect x="10" y="10" width="4" height="4" fill="#e9d5ff" />
      <rect x="6" y="6" width="4" height="4" fill="#581c87" />
    </svg>
  )
}

export function MinecraftMapIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <Image
      src={assetPath('/picsel/minecraft-map.webp')}
      alt=""
      width={64}
      height={64}
      className={`object-contain [image-rendering:pixelated] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] ${className}`}
    />
  )
}
