'use client'

import React from 'react'
import Image from 'next/image'
import { assetPath } from '@/lib/site'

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
        src={assetPath('/picsel/spice-logo.png')}
        alt="SPICE — Students' Personality, Intellect and Creativity Enhancement"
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
      {/* Blocky 3D PICSEL Wordmark with Creeper Face embedded in the 'P' */}
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 640 128"
          role="img"
          aria-label="PICSEL"
          className="h-auto w-[min(86vw,500px)] drop-shadow-[0_10px_18px_rgba(0,0,0,0.85)]"
        >
          <defs>
            <linearGradient id="mc-grass-dirt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8be23e" />
              <stop offset="36%" stopColor="#5aa624" />
              <stop offset="44%" stopColor="#46831c" />
              <stop offset="46%" stopColor="#945b2b" />
              <stop offset="100%" stopColor="#5f3616" />
            </linearGradient>
          </defs>

          {/* 3D Extrusion Depth Shadow */}
          <g transform="translate(8, 10)" fill="#1d1107" opacity="0.95">
            {/* P */}
            <path d="M16 12h76v72H44v32H16V12z" />
            {/* I */}
            <path d="M114 12h64v24h-18v56h18v24h-64V92h18V36h-18V12z" />
            {/* C */}
            <path d="M198 12h80v26h-52v52h52v26h-80V12z" />
            {/* S */}
            <path d="M298 12h80v26h-52v14h52v64h-80V90h52V74h-52V12z" />
            {/* E */}
            <path d="M398 12h80v24h-52v16h44v24h-44v16h52v24h-80V12z" />
            {/* L */}
            <path d="M498 12h28v80h54v24h-82V12z" />
          </g>

          {/* Mid Dirt Bevel */}
          <g transform="translate(4, 5)" fill="#4c2b11">
            <path d="M16 12h76v72H44v32H16V12z" />
            <path d="M114 12h64v24h-18v56h18v24h-64V92h18V36h-18V12z" />
            <path d="M198 12h80v26h-52v52h52v26h-80V12z" />
            <path d="M298 12h80v26h-52v14h52v64h-80V90h52V74h-52V12z" />
            <path d="M398 12h80v24h-52v16h44v24h-44v16h52v24h-80V12z" />
            <path d="M498 12h28v80h54v24h-82V12z" />
          </g>

          {/* Main Grass & Dirt Letters */}
          <g fill="url(#mc-grass-dirt)" stroke="#231408" strokeWidth="3" strokeLinejoin="miter">
            {/* P (Solid block head for Creeper face!) */}
            <path d="M16 12h76v72H44v32H16V12z" />
            {/* I */}
            <path d="M114 12h64v24h-18v56h18v24h-64V92h18V36h-18V12z" />
            {/* C */}
            <path d="M198 12h80v26h-52v52h52v26h-80V12z" />
            {/* S */}
            <path d="M298 12h80v26h-52v14h52v64h-80V90h52V74h-52V12z" />
            {/* E */}
            <path d="M398 12h80v24h-52v16h44v24h-44v16h52v24h-80V12z" />
            {/* L */}
            <path d="M498 12h28v80h54v24h-82V12z" />
          </g>

          {/* Grass Overhang Pixel Accents */}
          <g fill="#74bf34">
            <rect x="20" y="54" width="10" height="8" />
            <rect x="68" y="52" width="12" height="10" />
            <rect x="134" y="52" width="10" height="8" />
            <rect x="200" y="52" width="12" height="9" />
            <rect x="302" y="52" width="10" height="8" />
            <rect x="402" y="52" width="12" height="9" />
            <rect x="502" y="52" width="10" height="8" />
          </g>

          {/* Creeper Face inside 'P' */}
          <g fill="#10180e">
            <rect x="33" y="24" width="14" height="14" />
            <rect x="61" y="24" width="14" height="14" />
            <rect x="47" y="38" width="14" height="10" />
            <rect x="40" y="46" width="28" height="12" />
            <rect x="40" y="56" width="8" height="10" />
            <rect x="60" y="56" width="8" height="10" />
          </g>
        </svg>
      </div>

      {/* Subtitle Badge: THREE WORLDS. ONE BIG IDEA. */}
      <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-black/65 backdrop-blur-md rounded border border-white/15">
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
