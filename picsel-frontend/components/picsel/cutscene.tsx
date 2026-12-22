'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Compass } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { assetPath } from '@/lib/site'
import { sound } from '@/lib/sound'
import { Picsel3DLogo } from './brand'

interface WelcomePreludeProps {
  onEnterPortals?: () => void
  onExploreWorlds?: () => void
}

function SteveHeroFigure() {
  return (
    <svg viewBox="0 0 48 72" aria-hidden="true" className="size-full drop-shadow-[0_18px_32px_rgba(0,0,0,0.85)]">
      {/* Hair */}
      <path fill="#4a2e1d" d="M12 4h24v8H12z" />
      <path fill="#3a2315" d="M12 4h5v11h-5zm19 0h5v8h-5z" />
      {/* Face */}
      <path fill="#d8a27a" d="M14 11h20v14H14z" />
      <path fill="#c48a62" d="M14 21h20v4H14z" />
      {/* Eyes */}
      <path fill="#ffffff" d="M17 16h4v2h-4zm10 0h4v2h-4z" />
      <path fill="#3c5291" d="M19 16h2v2h-2zm10 0h2v2h-2z" />
      {/* Beard / Smile */}
      <path fill="#6d452e" d="M20 21h8v3h-8z" />
      {/* Cyan Tunic */}
      <path fill="#1d8594" d="M12 25h24v20H12z" />
      <path fill="#14636f" d="M12 25h5v20h-5zm19 0h5v20h-5z" />
      {/* Arms */}
      <path fill="#1d8594" d="M5 25h7v7H5zm31 0h7v7h-7z" />
      <path fill="#d8a27a" d="M5 32h7v12H5zm31 0h7v12h-7z" />
      {/* Legs */}
      <path fill="#2c3572" d="M14 45h9v19h-9zm11 0h9v19h-9z" />
      {/* Boots */}
      <path fill="#3b3e47" d="M14 63h9v5h-9zm11 0h9v5h-9z" />
    </svg>
  )
}

export function WelcomePrelude({ onEnterPortals, onExploreWorlds }: WelcomePreludeProps) {
  const containerRef = useRef<HTMLElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Ambient sanctuary backdrop rises gently as the user scrolls toward the portals
  const bgOpacity = useTransform(scrollYProgress, [0, 0.45, 0.9], [0.1, 0.28, 0.55])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1])

  // Steve leaps forward and descends toward the portals as the user scrolls
  const steveY = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [0, -18, 28, 80])
  const steveScale = useTransform(scrollYProgress, [0, 0.35, 0.85], [1, 1.06, 0.82])
  const steveOpacity = useTransform(scrollYProgress, [0, 0.72, 0.98], [1, 0.95, 0.15])

  // Beat 1: Opening flagship call fades out smoothly as Beat 2 enters
  const beat1Opacity = useTransform(scrollYProgress, [0, 0.24, 0.4], [1, 1, 0])
  const beat1Y = useTransform(scrollYProgress, [0, 0.38], [0, -36])

  // Beat 2: Flagship vision message & PICSEL mark glide in as user scrolls
  const beat2Opacity = useTransform(scrollYProgress, [0.28, 0.44, 0.78, 0.94], [0, 1, 1, 0.15])
  const beat2Y = useTransform(scrollYProgress, [0.28, 0.46, 0.94], [42, 0, -24])

  // Dimensional portal beams brighten toward the landing threshold
  const beamOpacity = useTransform(scrollYProgress, [0.35, 0.75, 1], [0.05, 0.42, 0.75])

  const handleJumpToPortals = () => {
    sound.playPortalWarp()
    onEnterPortals?.()
  }

  const handleJumpToWorlds = () => {
    sound.playClick()
    onExploreWorlds?.()
  }

  return (
    <section
      ref={containerRef}
      id="welcome"
      aria-label="PICSEL cinematic introduction"
      className={`relative bg-[#06080d] text-white ${reducedMotion ? 'min-h-screen' : 'h-[225vh]'}`}
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-8 sm:pt-24 sm:pb-10">
        {/* Subtle Emerging Portal Sanctuary Backdrop */}
        <motion.div
          style={reducedMotion ? { opacity: 0.25 } : { opacity: bgOpacity, scale: bgScale }}
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src={assetPath('/picsel/clean-hub-portals.jpg')}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Flagship Dark Vignette & Architectural Grid */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,8,13,0.92)_0%,rgba(6,8,13,0.55)_48%,rgba(6,8,13,0.96)_100%)]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Subtle Three-World Light Beams at Bottom Threshold */}
        <motion.div
          aria-hidden="true"
          style={reducedMotion ? { opacity: 0.3 } : { opacity: beamOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56"
        >
          <div className="mx-auto grid h-full max-w-4xl grid-cols-3 gap-6 px-8 blur-2xl">
            <div className="bg-gradient-to-t from-[#5da433]/40 via-[#4dedf4]/15 to-transparent" />
            <div className="bg-gradient-to-t from-[#e64326]/45 via-[#ff773d]/15 to-transparent" />
            <div className="bg-gradient-to-t from-[#9c38cf]/45 via-[#d670ff]/15 to-transparent" />
          </div>
        </motion.div>

        {/* Top Prestige Organizer Bar */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
            <Image
              src={assetPath('/picsel/spice-logo.png')}
              alt="SPICE — Students' Personality, Intellect and Creativity Enhancement"
              width={22}
              height={22}
              priority
              className="size-5 rounded-sm bg-white object-contain p-0.5"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
              VESIT-MCA × SPICE · Flagship Edition
            </span>
          </div>

          <button
            type="button"
            onClick={handleJumpToPortals}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/75 transition hover:border-[#ffdd59]/60 hover:text-white cursor-pointer"
          >
            <span>Skip to Portals</span>
            <ArrowDown aria-hidden="true" className="size-3" />
          </button>
        </div>

        {/* Center Stage: Steve Drop-In + Scroll-Driven Flagship Narrative */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 sm:px-6 lg:px-8">
          <div className="grid w-full items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left Column: Layered Scroll Choreography */}
            <div className="relative min-h-[280px] sm:min-h-[320px] flex items-center">
              {/* Beat 1: Initial Load (Steve Lands + Opening Question) */}
              <motion.div
                style={reducedMotion ? undefined : { opacity: beat1Opacity, y: beat1Y }}
                className="w-full"
              >
                <span className="inline-flex items-center gap-2 rounded border border-[#4dedf4]/30 bg-[#4dedf4]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9beff5]">
                  <Compass aria-hidden="true" className="size-3.5" />
                  Inaugural MCA Hackathon · Nov 2026
                </span>

                <h1 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                  Are you ready to explore <span className="text-[#ffdd59]">new worlds?</span>
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                  For the first time, VESIT-MCA and SPICE open a 24-hour engineering arena built for builders who ship
                  working software—not slide decks.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleJumpToPortals}
                    className="mc-btn-wood inline-flex items-center gap-2 rounded px-6 py-3 font-pixel text-[11px] uppercase tracking-wider cursor-pointer"
                  >
                    <span>Enter Portal Hub</span>
                    <ArrowDown aria-hidden="true" className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleJumpToWorlds}
                    className="mc-btn-stone inline-flex items-center gap-2 rounded px-5 py-3 font-pixel text-[11px] uppercase tracking-wider cursor-pointer"
                  >
                    <span>Explore Tracks</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </motion.div>

              {/* Beat 2: Revealed as User Scrolls (Flagship Vision & PICSEL Title) */}
              {!reducedMotion && (
                <motion.div
                  style={{ opacity: beat2Opacity, y: beat2Y }}
                  className="pointer-events-none absolute inset-0 flex flex-col justify-center"
                >
                  <Picsel3DLogo className="items-start" />
                  <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
                    <strong className="text-white">One flagship stage. Three proving grounds.</strong> Gather real-world
                    utility in the <span className="text-[#88e33e] font-semibold">Overworld</span>, forge resilient
                    systems in the <span className="text-[#ff773d] font-semibold">Nether</span>, and pioneer frontier
                    intelligence in <span className="text-[#d670ff] font-semibold">The End</span>.
                  </p>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ffdd59]">
                    Keep scrolling to step into the Portal Sanctuary ↓
                  </p>
                </motion.div>
              )}
            </div>

            {/* Right Column: Steve Dropping In From Top of Screen */}
            <div className="relative flex flex-col items-center justify-center">
              {/* Vertical Descent Trail Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 h-32 w-px bg-gradient-to-b from-transparent via-[#4dedf4]/60 to-transparent"
              />

              <motion.div
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '-55vh', scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 155,
                  damping: 18,
                  mass: 0.9,
                  delay: 0.12,
                }}
                style={reducedMotion ? undefined : { y: steveY, scale: steveScale, opacity: steveOpacity }}
                className="relative flex flex-col items-center"
              >
                <div className="size-36 sm:size-44 lg:size-48">
                  <SteveHeroFigure />
                </div>

                {/* Landing Shockwave Ring */}
                <motion.div
                  aria-hidden="true"
                  initial={reducedMotion ? { opacity: 0.3, scale: 1 } : { opacity: 0, scale: 0.3 }}
                  animate={reducedMotion ? { opacity: 0.3, scale: 1 } : { opacity: [0, 0.85, 0.28], scale: [0.3, 1.3, 1] }}
                  transition={{ delay: 0.45, duration: 0.75, ease: 'easeOut' }}
                  className="-mt-3 h-5 w-36 rounded-[100%] border border-[#4dedf4]/60 bg-[#4dedf4]/15 blur-[1px] sm:w-44"
                />
              </motion.div>

              {/* Obsidian / Deepslate Pedestal */}
              <div className="mt-1 w-48 rounded-lg border border-white/15 bg-[#121621]/90 px-4 py-2 text-center shadow-[0_12px_30px_rgba(0,0,0,0.7)] backdrop-blur-md sm:w-56">
                <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#4dedf4]">
                  Checkpoint 00 · Spawn
                </span>
                <span className="mt-0.5 block font-pixel text-[9px] text-white/85">
                  VESIT CAMPUS, MUMBAI
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-center px-4">
          <div className="flex flex-col items-center gap-2 text-white/55">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
              Scroll to descend
            </span>
            <motion.span
              aria-hidden="true"
              animate={reducedMotion ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-5 w-px bg-gradient-to-b from-[#ffdd59] to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
