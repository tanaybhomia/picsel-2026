'use client'

import React from 'react'
import Image from 'next/image'

/** VESIT-MCA Logo (Flame inside square/diamond with VES label) */
export function VesitLogo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className || ''}`}>
      {/* VES Emblem */}
      <div className="relative size-9 shrink-0 overflow-hidden rounded bg-[#1c1e28] p-1 border border-white/20 shadow-sm flex items-center justify-center">
        <svg viewBox="0 0 36 36" className="size-full" fill="none">
          {/* Flame Icon */}
          <path
            d="M18 4 C18 10 24 13 24 19 C24 25.5 19.5 28 18 28 C16.5 28 12 25.5 12 19 C12 14.5 15.5 12 16 8 C16 11 17.5 12.5 18 12.5 C18.5 12.5 19 11 18 4 Z"
            fill="url(#ves-flame-grad)"
          />
          <path
            d="M18 15 C19 18 21 20 21 23 C21 26 19 27.5 18 27.5 C17 27.5 15 26 15 23 C15 20.5 17 19 18 15 Z"
            fill="#ffdd59"
          />
          {/* VES text at bottom */}
          <text
            x="18"
            y="34"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="6"
            fontFamily="'Press Start 2P', monospace"
            fontWeight="bold"
            letterSpacing="0.5"
          >
            VES
          </text>
          <defs>
            <linearGradient id="ves-flame-grad" x1="12" y1="4" x2="24" y2="28" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ff5252" />
              <stop offset="0.6" stopColor="#ff793f" />
              <stop offset="1" stopColor="#ffb142" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col text-left leading-none">
        <span className="font-pixel text-[11px] sm:text-[12px] font-bold text-white tracking-wide">
          VESIT-MCA
        </span>
        <span className="text-[9px] sm:text-[10px] text-white/70 font-sans tracking-tight mt-0.5 max-w-[190px] truncate sm:max-w-none">
          Vivekanand Education Society&apos;s Institute of Technology
        </span>
      </div>
    </div>
  )
}

/** SPICE Committee Logo */
export function SpiceLogo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className || ''}`}>
      <Image
        src="/picsel/spice-logo.png"
        alt="SPICE logo"
        width={48}
        height={48}
        className="size-10 shrink-0 rounded bg-white object-contain p-0.5 shadow-sm"
      />
      <div className="flex flex-col text-left leading-none">
        <span className="font-pixel text-[11px] font-bold text-[#9dcc60] tracking-wide">
          SPICE
        </span>
        <span className="text-[9px] text-white/70 font-sans tracking-tight mt-0.5 hidden md:inline">
          Students&apos; Personality, Intellect and Creativity Enhancement
        </span>
      </div>
    </div>
  )
}

/** 3D Minecraft PICSEL Wordmark Logo with Creeper face inside 'P' */
export function Picsel3DLogo({ className }: { className?: string }) {
  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className || ''}`}>
      {/* Logo Typography with 3D block text effect */}
      <div className="relative flex items-center justify-center">
        {/* Shadow layer */}
        <h1
          aria-label="PICSEL"
          className="font-pixel text-[clamp(2.5rem,8vw,5.5rem)] font-bold tracking-wider text-[#1e1308] absolute top-[4px] left-[4px] sm:top-[6px] sm:left-[6px] pointer-events-none select-none opacity-85"
        >
          PICSEL
        </h1>
        {/* Mid 3D Extrusion Layer */}
        <h1
          aria-hidden="true"
          className="font-pixel text-[clamp(2.5rem,8vw,5.5rem)] font-bold tracking-wider text-[#633a18] absolute top-[2px] left-[2px] sm:top-[3px] sm:left-[3px] pointer-events-none select-none"
        >
          PICSEL
        </h1>
        {/* Front Textured Layer: Grass Green Top, Dirt Brown Bottom */}
        <h1
          aria-hidden="true"
          className="font-pixel text-[clamp(2.5rem,8vw,5.5rem)] font-bold tracking-wider relative"
          style={{
            background: 'linear-gradient(180deg, #74bf34 0%, #5ba826 42%, #855328 43%, #683e1c 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.8))',
          }}
        >
          PICSEL
        </h1>
      </div>

      {/* Subtitle Badge: THREE WORLDS. ONE BIG IDEA. */}
      <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-black/60 backdrop-blur-md rounded border border-white/15">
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
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" fill="#d9b479" stroke="#704b20" strokeWidth="2" />
      <path d="M5 8 L10 6 L14 9 L19 7" stroke="#3d6b2c" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1 2" />
      <circle cx="14" cy="9" r="2" fill="#c52828" stroke="#ffffff" strokeWidth="0.8" />
      <rect x="7" y="13" width="4" height="3" fill="#4a8505" />
      <rect x="13" y="14" width="5" height="4" fill="#2b5f9e" />
    </svg>
  )
}
