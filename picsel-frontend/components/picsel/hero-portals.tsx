'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Code2, Sparkles, Trophy, X } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { assetPath, WorldId, WORLDS } from '@/lib/site'
import { sound } from '@/lib/sound'
import { EndBlockIcon, GrassBlockIcon, NetherBlockIcon, Picsel3DLogo } from './brand'
import { OpenWorldNpcs } from './open-world-npcs'
import { DimensionParticles } from './particles'

interface HeroPortalsProps {
  onOpenProblemStatement?: (worldId: 'overworld' | 'nether' | 'the-end') => void
  onOpenRegister?: () => void
  onReplayCutscene?: () => void
  onSelectTrack?: (trackTitle: string) => void
}

type PlayableWorld = 'overworld' | 'nether' | 'the-end'

const WORLD_TRANSITIONS: Record<WorldId, { title: string; subtitle: string; image: string; accent: string }> = {
  hub: {
    title: 'PORTAL SANCTUARY',
    subtitle: 'THE JOURNEY BEGINS',
    image: assetPath('/picsel/clean-hub-portals.jpg'),
    accent: '#d670ff',
  },
  overworld: {
    title: 'OVERWORLD',
    subtitle: 'A NEW WORLD AWAKENS',
    image: assetPath('/picsel/clean-overworld.jpg'),
    accent: '#8de34d',
  },
  nether: {
    title: 'NETHER',
    subtitle: 'CROSSING INTO THE CRUCIBLE',
    image: assetPath('/picsel/clean-nether.jpg'),
    accent: '#ff7043',
  },
  'the-end': {
    title: 'THE END',
    subtitle: 'BEYOND THE EDGE OF THE KNOWN',
    image: assetPath('/picsel/clean-the-end.jpg'),
    accent: '#d58aff',
  },
}

function SteveCompanionBadge({ world }: { world: PlayableWorld }) {
  const status =
    world === 'overworld'
      ? 'Steve jumped in · Exploring Overworld'
      : world === 'nether'
        ? 'Steve leaped into the Nether'
        : 'Steve stopped inside The End'

  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-black/75 px-3 py-1.5 backdrop-blur-md shadow-lg">
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0">
        <rect width="16" height="5" fill="#513323" />
        <rect y="5" width="16" height="11" fill="#d9a47c" />
        <rect x="2" y="8" width="3" height="2" fill="#26333d" />
        <rect x="11" y="8" width="3" height="2" fill="#26333d" />
        <rect x="5" y="12" width="6" height="2" fill="#8b5a3c" />
      </svg>
      <span className="font-mono text-[10px] text-white/85">{status}</span>
    </div>
  )
}

export function HeroPortals({
  onOpenProblemStatement,
  onReplayCutscene,
  onSelectTrack,
}: HeroPortalsProps) {
  const [currentView, setCurrentView] = useState<WorldId>('hub')
  const [visitedWorlds, setVisitedWorlds] = useState<Set<string>>(new Set())
  const [isWarping, setIsWarping] = useState(false)
  const [warpTarget, setWarpTarget] = useState<WorldId | null>(null)
  const [achievementUnlocked, setAchievementUnlocked] = useState(false)
  const [slateWorld, setSlateWorld] = useState<PlayableWorld | null>(null)
  const [slateTrackIndex, setSlateTrackIndex] = useState(0)
  const warpTimers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    return () => warpTimers.current.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    if (!slateWorld) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        sound.playClick()
        setSlateWorld(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [slateWorld])

  const openWorldSlate = (worldId: PlayableWorld) => {
    sound.playClick()
    setSlateTrackIndex(0)
    setSlateWorld(worldId)
  }

  const handleTravelTo = (worldId: WorldId) => {
    if (worldId === currentView || isWarping) return

    sound.playPortalWarp()
    setWarpTarget(worldId)
    setIsWarping(true)

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const transitionDuration = prefersReducedMotion ? 0 : 1450
    const revealDuration = Math.round(transitionDuration * 0.64)

    warpTimers.current = [
      setTimeout(() => {
        setCurrentView(worldId)

        if (worldId !== 'hub') {
          setVisitedWorlds((prev) => {
            const next = new Set(prev)
            next.add(worldId)
            if (next.size === 3 && !achievementUnlocked) {
              setAchievementUnlocked(true)
              setTimeout(() => {
                sound.playLevelUp()
              }, 300)
            } else {
              sound.playXpOrb()
            }
            return next
          })
        }
      }, revealDuration),
      setTimeout(() => setIsWarping(false), transitionDuration),
    ]
  }

  const exploredCount = visitedWorlds.size
  const xpPercentage = Math.round((exploredCount / 3) * 100)
  const activeSlateWorld = slateWorld ? WORLDS[slateWorld] : null
  const activeSlateTrack = activeSlateWorld ? activeSlateWorld.tracks[slateTrackIndex] ?? activeSlateWorld.tracks[0] : null

  return (
    <section id="home" className="relative isolate w-full bg-[#07090d] select-none sm:h-[210vh]">
      <AnimatePresence>
        {isWarping && (
          <motion.div
            key="world-transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#07050d]"
            role="status"
            aria-live="assertive"
          >
            {warpTarget && (
              <>
                <motion.div
                  initial={{ clipPath: 'circle(0% at 50% 50%)', scale: 0.72 }}
                  animate={{ clipPath: 'circle(150% at 50% 50%)', scale: 1.08 }}
                  transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={WORLD_TRANSITIONS[warpTarget].image}
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className={`world-background object-cover ${
                      warpTarget === 'hub' ? '' : `world-background--${warpTarget}`
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70" />
                </motion.div>

                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.08, opacity: 0, rotate: -35 }}
                  animate={{ scale: [0.08, 0.72, 1.45], opacity: [0, 1, 0], rotate: 145 }}
                  transition={{ duration: 1.05, times: [0, 0.45, 1], ease: 'easeInOut' }}
                  className="pointer-events-none absolute aspect-square w-[min(76vw,76vh)] rounded-full border-[3px] border-white/80"
                  style={{
                    boxShadow: `0 0 22px ${WORLD_TRANSITIONS[warpTarget].accent}, inset 0 0 34px ${WORLD_TRANSITIONS[warpTarget].accent}99, 0 0 110px ${WORLD_TRANSITIONS[warpTarget].accent}88`,
                  }}
                >
                  <div
                    className="absolute inset-[7%] rounded-full border-2 border-dashed border-white/60"
                    style={{ boxShadow: `inset 0 0 28px ${WORLD_TRANSITIONS[warpTarget].accent}` }}
                  />
                </motion.div>

                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0.85, scale: 0.2 }}
                  animate={{ opacity: [0.85, 0.22, 0], scale: [0.2, 1.4, 2.1] }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="pointer-events-none absolute size-32 rounded-full blur-2xl"
                  style={{ backgroundColor: WORLD_TRANSITIONS[warpTarget].accent }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 22, scale: 0.94 }}
                  animate={{ opacity: [0, 1, 1], y: [22, 0, 0], scale: [0.94, 1, 1] }}
                  transition={{ duration: 1.15, times: [0, 0.55, 1], ease: 'easeOut' }}
                  className="absolute inset-x-4 bottom-[16%] z-10 text-center sm:bottom-[13%]"
                >
                  <span
                    className="mb-3 block font-mono text-[10px] font-bold tracking-[0.35em] sm:text-xs"
                    style={{ color: WORLD_TRANSITIONS[warpTarget].accent }}
                  >
                    {WORLD_TRANSITIONS[warpTarget].subtitle}
                  </span>
                  <p className="font-pixel text-xl tracking-[0.12em] text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.9)] sm:text-4xl">
                    {WORLD_TRANSITIONS[warpTarget].title}
                  </p>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.45, duration: 0.5, ease: 'easeOut' }}
                    className="mx-auto mt-5 h-px w-28 origin-center sm:w-40"
                    style={{ backgroundColor: WORLD_TRANSITIONS[warpTarget].accent }}
                  />
                </motion.div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Worlds Selection Stage (pins cleanly after Welcome Prelude) */}
      <div className="sm:sticky sm:top-0 overflow-hidden bg-[#07090d]">
        <motion.div
          initial={{ opacity: 0.85, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative mx-auto min-h-[600px] h-[100svh] w-full overflow-hidden bg-[#07090d] shadow-2xl"
        >
        <DimensionParticles dimension={currentView} />

        {/* ========================================================================= */}
        {/* VIEW 1: THE HUB (Clean 3-Portals Background + Real Interactive UI on Top) */}
        {/* ========================================================================= */}
        {currentView === 'hub' && (
          <div className="relative size-full">
            <motion.div
              initial={{ scale: 1.04 }}
              animate={{ scale: 1.0 }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
              className="relative size-full"
            >
              <Image
                src={assetPath('/picsel/clean-hub-portals.jpg')}
                alt="PICSEL Portal Sanctuary - Overworld, Nether, and The End"
                fill
                priority
                className="object-cover object-center"
              />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/45 pointer-events-none" />

            <OpenWorldNpcs dimension="hub" />

            <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 lg:p-8 pt-16 sm:pt-20 lg:pt-24 max-w-[1440px] mx-auto pointer-events-none">
              {/* Top Center: 3D PICSEL Logo & Dimension Pills */}
              <div className="flex flex-col items-center pointer-events-auto">
                <Picsel3DLogo />

                <div className="mt-2.5 flex items-center justify-center gap-2 sm:gap-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 shadow-xl">
                  <button
                    type="button"
                    onClick={() => handleTravelTo('overworld')}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#2b4c1a]/90 hover:bg-[#3d6e24] border border-[#5da433] text-white text-[10px] sm:text-xs font-pixel transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md"
                  >
                    <GrassBlockIcon className="size-3.5" />
                    <span>EXPLORE</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTravelTo('nether')}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#4a1814]/90 hover:bg-[#6e221b] border border-[#e64326] text-white text-[10px] sm:text-xs font-pixel transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md"
                  >
                    <NetherBlockIcon className="size-3.5" />
                    <span>BUILD</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTravelTo('the-end')}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#35164d]/90 hover:bg-[#4d1f70] border border-[#9c38cf] text-white text-[10px] sm:text-xs font-pixel transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md"
                  >
                    <EndBlockIcon className="size-3.5" />
                    <span>INNOVATE</span>
                  </button>
                </div>
              </div>

              {/* Center: Interactive Portal Shimmer Gates + Always-Discoverable Portal Plaques */}
              <div className="grid grid-cols-3 gap-3 sm:gap-8 max-w-4xl w-full mx-auto h-[40%] my-auto pointer-events-auto">
                {/* Overworld Portal */}
                <button
                  type="button"
                  onClick={() => handleTravelTo('overworld')}
                  title="Step through the Overworld Portal"
                  aria-label="Enter the Overworld portal"
                  className="group relative flex size-full cursor-pointer flex-col items-center justify-end rounded-2xl pb-2 transition-transform duration-500 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4dedf4]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[8%] top-[3%] bottom-[22%] scale-95 rounded-[48%] opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                    style={{
                      background: 'radial-gradient(ellipse, rgba(77,237,244,0.32) 0%, rgba(77,237,244,0.12) 42%, transparent 72%)',
                      boxShadow: 'inset 0 0 34px rgba(77,237,244,0.55), 0 0 38px rgba(77,237,244,0.42)',
                    }}
                  />
                  <span className="relative z-10 rounded border border-[#4dedf4]/60 bg-black/85 px-2 py-1 text-center font-pixel text-[8px] leading-tight text-[#9ef6fa] shadow-xl transition-all group-hover:border-[#4dedf4] group-hover:bg-[#0b2329] group-hover:text-white sm:px-3 sm:py-1.5 sm:text-[10px]">
                    EXPLORE OVERWORLD
                  </span>
                </button>

                {/* Nether Portal */}
                <button
                  type="button"
                  onClick={() => handleTravelTo('nether')}
                  title="Step through the Nether Portal"
                  aria-label="Enter the Nether portal"
                  className="group relative flex size-full cursor-pointer flex-col items-center justify-end rounded-2xl pb-2 transition-transform duration-500 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5722]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[8%] top-[3%] bottom-[22%] scale-95 rounded-[48%] opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                    style={{
                      background: 'radial-gradient(ellipse, rgba(255,87,34,0.34) 0%, rgba(255,87,34,0.13) 42%, transparent 72%)',
                      boxShadow: 'inset 0 0 34px rgba(255,87,34,0.55), 0 0 38px rgba(255,87,34,0.42)',
                    }}
                  />
                  <span className="relative z-10 rounded border border-[#ff773d]/60 bg-black/85 px-2 py-1 text-center font-pixel text-[8px] leading-tight text-[#ffb08f] shadow-xl transition-all group-hover:border-[#ff5722] group-hover:bg-[#2d100a] group-hover:text-white sm:px-3 sm:py-1.5 sm:text-[10px]">
                    ENTER NETHER
                  </span>
                </button>

                {/* The End Portal */}
                <button
                  type="button"
                  onClick={() => handleTravelTo('the-end')}
                  title="Step through The End Portal"
                  aria-label="Enter The End portal"
                  className="group relative flex size-full cursor-pointer flex-col items-center justify-end rounded-2xl pb-2 transition-transform duration-500 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d670ff]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[8%] top-[3%] bottom-[22%] scale-95 rounded-[48%] opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                    style={{
                      background: 'radial-gradient(ellipse, rgba(214,112,255,0.34) 0%, rgba(214,112,255,0.13) 42%, transparent 72%)',
                      boxShadow: 'inset 0 0 34px rgba(214,112,255,0.58), 0 0 38px rgba(214,112,255,0.45)',
                    }}
                  />
                  <span className="relative z-10 rounded border border-[#d670ff]/60 bg-black/85 px-2 py-1 text-center font-pixel text-[8px] leading-tight text-[#e8b8ff] shadow-xl transition-all group-hover:border-[#d670ff] group-hover:bg-[#210d2e] group-hover:text-white sm:px-3 sm:py-1.5 sm:text-[10px]">
                    DISCOVER THE END
                  </span>
                </button>
              </div>

              {/* Bottom: Authentic Minecraft 3D GUI Buttons & XP Bar */}
              <div className="flex flex-col items-center gap-3 w-full pointer-events-auto">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 w-full max-w-xl">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick()
                      onReplayCutscene?.()
                    }}
                    className="w-full sm:w-auto min-w-[165px] mc-btn-wood py-2.5 px-6 rounded font-pixel text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 transition-transform"
                  >
                    <span className="text-[#ffdd59]">▶</span>
                    <span>PLAY</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick()
                      onOpenProblemStatement?.('overworld')
                    }}
                    className="w-full sm:w-auto min-w-[190px] mc-btn-stone py-2.5 px-5 rounded font-pixel text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 transition-transform"
                  >
                    <span>🌐</span>
                    <span>EXPLORE WORLDS</span>
                  </button>

                  <a
                    href="#timeline"
                    onClick={(e) => {
                      e.preventDefault()
                      sound.playClick()
                      const el = document.getElementById('timeline')
                      const target = (el?.closest('[data-sticky-root]') as HTMLElement | null) ?? el
                      target?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="w-full sm:w-auto min-w-[190px] mc-btn-dark py-2.5 px-4 rounded font-pixel text-xs tracking-wider flex items-center justify-center gap-2 text-center cursor-pointer shadow-lg active:scale-95 transition-transform"
                  >
                    <span>HOW TO PARTICIPATE</span>
                    <span>&gt;</span>
                  </a>
                </div>

                {/* Bottom HUD: Worlds Explored XP Tracker */}
                <div className="w-full max-w-xl flex items-center justify-between gap-3 pt-1">
                  <div className="ml-auto flex items-center gap-2 bg-black/80 backdrop-blur-md px-3.5 py-1 rounded-lg border border-white/15 shadow-md">
                    <span className="font-pixel text-[10px] text-white">
                      WORLDS EXPLORED {exploredCount}/3
                    </span>
                    <div className="flex items-center gap-1">
                      {['overworld', 'nether', 'the-end'].map((w) => (
                        <span
                          key={w}
                          className={`size-2.5 rounded-sm border ${
                            visitedWorlds.has(w)
                              ? 'bg-[#55ff55] border-[#55ff55] shadow-[0_0_6px_#55ff55]'
                              : 'border-white/30 bg-black/60'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Experience Bar */}
                <div className="w-full max-w-xl h-2 rounded-sm bg-[#11141a] border border-black shadow-inner overflow-hidden p-0.5">
                  <div
                    className="h-full bg-gradient-to-r from-[#4cb000] via-[#80ff00] to-[#55ff55] shadow-[0_0_10px_#80ff00] transition-all duration-700"
                    style={{ width: `${Math.max(15, xpPercentage)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 2: OVERWORLD                                                         */}
        {/* ========================================================================= */}
        {currentView === 'overworld' && (
          <div className="relative size-full">
            <Image
              src={assetPath('/picsel/clean-overworld.jpg')}
              alt="World 1 - Overworld - Explore Real-World Challenges"
              fill
              priority
              className="world-background world-background--overworld object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />

            <OpenWorldNpcs dimension="overworld" />

            <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 lg:p-8 pt-16 sm:pt-20 lg:pt-24 max-w-[1440px] mx-auto pointer-events-none">
              <div className="flex flex-wrap items-center justify-between gap-2 w-full pointer-events-auto">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleTravelTo('hub')}
                    className="mc-btn-stone px-3.5 py-1.5 sm:px-4 sm:py-2 rounded font-pixel text-[10px] sm:text-xs flex items-center gap-2 cursor-pointer shadow-xl"
                  >
                    <ArrowLeft className="size-3.5" />
                    <span>PORTAL HUB</span>
                  </button>
                  <SteveCompanionBadge world="overworld" />
                </div>

                <div className="flex items-center gap-1.5 bg-black/80 backdrop-blur-md p-1.5 rounded-lg border border-[#5da433] shadow-lg">
                  <button
                    type="button"
                    className="px-3 py-1 rounded bg-[#5da433] text-black font-pixel text-[10px] sm:text-xs font-bold"
                  >
                    OVERWORLD
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTravelTo('nether')}
                    className="px-3 py-1 rounded text-white/70 hover:text-white font-pixel text-[10px] sm:text-xs cursor-pointer"
                  >
                    NETHER →
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTravelTo('the-end')}
                    className="px-3 py-1 rounded text-white/70 hover:text-white font-pixel text-[10px] sm:text-xs cursor-pointer"
                  >
                    THE END →
                  </button>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-6 items-end pb-2 pointer-events-auto">
                <div className="lg:col-span-7 flex flex-col items-start gap-3">
                  <div className="flex items-center gap-2 px-3 py-1 rounded bg-[#3b2814]/95 border border-[#77c73a] text-[#a5ed75] font-pixel text-[10px] shadow-md">
                    <GrassBlockIcon className="size-3.5" />
                    <span>WORLD 1 · OVERWORLD</span>
                  </div>

                  <h2
                    className="font-pixel text-3xl sm:text-5xl tracking-wider leading-none"
                    style={{
                      background: 'linear-gradient(180deg, #8ee845 0%, #5da433 45%, #8f5c2e 46%, #683e1c 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      filter: 'drop-shadow(3px 3px 0px #000000)',
                    }}
                  >
                    OVERWORLD
                  </h2>

                  <p className="font-pixel text-xs sm:text-sm text-white tracking-wider uppercase mc-text-shadow">
                    EXPLORE REAL-WORLD CHALLENGES
                  </p>

                  <p className="text-white/90 font-sans text-xs sm:text-sm leading-relaxed max-w-md bg-black/65 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                    Take on grounded, everyday problems that matter. From smart campus utilities to accessible learning
                    tools, the Overworld is your starting sandbox.
                  </p>

                  <button
                    type="button"
                    onClick={() => openWorldSlate('overworld')}
                    className="mt-1 mc-btn-wood py-3 px-6 rounded font-pixel text-xs sm:text-sm tracking-wider flex items-center gap-2.5 cursor-pointer shadow-xl active:scale-95 transition-transform"
                  >
                    <span>VIEW FULL PROBLEM STATEMENT</span>
                    <ArrowRight className="size-4" />
                  </button>
                </div>

                <div className="lg:col-span-5 flex flex-col items-end gap-3 w-full">
                  <div className="mc-signboard w-full max-w-sm p-4 sm:p-5 rounded-lg border-2 border-[#3e240a] text-[#291705] shadow-2xl">
                    <h3 className="font-pixel text-xs sm:text-sm font-bold tracking-wider mb-2 text-[#241303]">
                      Overworld Challenge
                    </h3>
                    <ul className="text-xs sm:text-sm font-semibold space-y-1 mb-4 text-[#2d1907]">
                      <li>• Real-world problems.</li>
                      <li>• Practical solutions.</li>
                      <li>• Lasting impact.</li>
                    </ul>
                    <button
                      type="button"
                      onClick={() => openWorldSlate('overworld')}
                      className="mc-btn-dark py-2 px-4 rounded font-pixel text-[10px] tracking-wider w-full flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>READ CHALLENGE</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 3: NETHER                                                            */}
        {/* ========================================================================= */}
        {currentView === 'nether' && (
          <div className="relative size-full">
            <Image
              src={assetPath('/picsel/clean-nether.jpg')}
              alt="World 2 - Nether - Build Bolder Solutions"
              fill
              priority
              className="world-background world-background--nether object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />

            <OpenWorldNpcs dimension="nether" />

            <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 lg:p-8 pt-16 sm:pt-20 lg:pt-24 max-w-[1440px] mx-auto pointer-events-none">
              <div className="flex flex-wrap items-center justify-between gap-2 w-full pointer-events-auto">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleTravelTo('hub')}
                    className="mc-btn-stone px-3.5 py-1.5 sm:px-4 sm:py-2 rounded font-pixel text-[10px] sm:text-xs flex items-center gap-2 cursor-pointer shadow-xl"
                  >
                    <ArrowLeft className="size-3.5" />
                    <span>PORTAL HUB</span>
                  </button>
                  <SteveCompanionBadge world="nether" />
                </div>

                <div className="flex items-center gap-1.5 bg-black/80 backdrop-blur-md p-1.5 rounded-lg border border-[#e64326] shadow-lg">
                  <button
                    type="button"
                    onClick={() => handleTravelTo('overworld')}
                    className="px-3 py-1 rounded text-white/70 hover:text-white font-pixel text-[10px] sm:text-xs cursor-pointer"
                  >
                    ◄ OVERWORLD
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1 rounded bg-[#e64326] text-white font-pixel text-[10px] sm:text-xs font-bold"
                  >
                    NETHER
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTravelTo('the-end')}
                    className="px-3 py-1 rounded text-white/70 hover:text-white font-pixel text-[10px] sm:text-xs cursor-pointer"
                  >
                    THE END →
                  </button>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-6 items-end pb-2 pointer-events-auto">
                <div className="lg:col-span-7 flex flex-col items-start gap-3">
                  <div className="flex items-center gap-2 px-3 py-1 rounded bg-[#4a1814]/90 border border-[#e64326] text-[#ff773d] font-pixel text-[10px] shadow-md">
                    <NetherBlockIcon className="size-3.5" />
                    <span>WORLD 2 · NETHER</span>
                  </div>

                  <h2 className="font-pixel text-3xl sm:text-5xl text-[#ff5722] mc-text-shadow-thick tracking-wider leading-none">
                    NETHER
                  </h2>

                  <p className="font-pixel text-xs sm:text-sm text-white tracking-wider uppercase mc-text-shadow">
                    BUILD BOLDER SOLUTIONS
                  </p>

                  <p className="text-white/85 font-sans text-xs sm:text-sm leading-relaxed max-w-md bg-black/65 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                    Take on complex, high-stakes challenges that push you to think beyond the obvious. The Nether
                    challenges you to design bold, innovative solutions for real-world problems.
                  </p>

                  <button
                    type="button"
                    onClick={() => openWorldSlate('nether')}
                    className="mt-1 mc-btn-wood py-3 px-6 rounded font-pixel text-xs sm:text-sm tracking-wider flex items-center gap-2.5 cursor-pointer shadow-xl active:scale-95 transition-transform"
                  >
                    <span>VIEW PROBLEM STATEMENT</span>
                    <ArrowRight className="size-4" />
                  </button>
                </div>

                {/* Right: Piglin / Nether Challenge Callout Card */}
                <div className="lg:col-span-5 flex flex-col items-end w-full">
                  <div className="mc-panel-nether w-full max-w-sm p-4 sm:p-5 rounded-lg shadow-2xl">
                    <p className="text-xs sm:text-sm text-white/90 font-sans leading-relaxed mb-4">
                      Bold ideas thrive in the Nether. Ready to take on a high-stakes challenge?
                    </p>
                    <button
                      type="button"
                      onClick={() => openWorldSlate('nether')}
                      className="mc-btn-gold w-full py-2.5 px-4 font-pixel text-[10px] tracking-wider rounded cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>EXPLORE THE CHALLENGE</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 4: THE END                                                           */}
        {/* ========================================================================= */}
        {currentView === 'the-end' && (
          <div className="relative size-full">
            <Image
              src={assetPath('/picsel/clean-the-end.jpg')}
              alt="World 3 - The End - Innovate Beyond Boundaries"
              fill
              priority
              className="world-background world-background--the-end object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />

            <OpenWorldNpcs dimension="the-end" />

            <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 lg:p-8 pt-16 sm:pt-20 lg:pt-24 max-w-[1440px] mx-auto pointer-events-none">
              <div className="flex flex-wrap items-center justify-between gap-2 w-full pointer-events-auto">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleTravelTo('hub')}
                    className="mc-btn-stone px-3.5 py-1.5 sm:px-4 sm:py-2 rounded font-pixel text-[10px] sm:text-xs flex items-center gap-2 cursor-pointer shadow-xl"
                  >
                    <ArrowLeft className="size-3.5" />
                    <span>PORTAL HUB</span>
                  </button>
                  <SteveCompanionBadge world="the-end" />
                </div>

                <div className="flex items-center gap-1.5 bg-black/80 backdrop-blur-md p-1.5 rounded-lg border border-[#9c38cf] shadow-lg">
                  <button
                    type="button"
                    onClick={() => handleTravelTo('overworld')}
                    className="px-3 py-1 rounded text-white/70 hover:text-white font-pixel text-[10px] sm:text-xs cursor-pointer"
                  >
                    ◄ OVERWORLD
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTravelTo('nether')}
                    className="px-3 py-1 rounded text-white/70 hover:text-white font-pixel text-[10px] sm:text-xs cursor-pointer"
                  >
                    NETHER
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1 rounded bg-[#9c38cf] text-white font-pixel text-[10px] sm:text-xs font-bold"
                  >
                    THE END
                  </button>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-6 items-end pb-2 pointer-events-auto">
                <div className="lg:col-span-7 flex flex-col items-start gap-3">
                  <div className="flex items-center gap-2 px-3 py-1 rounded bg-[#35164d]/90 border border-[#9c38cf] text-[#d670ff] font-pixel text-[10px] shadow-md">
                    <EndBlockIcon className="size-3.5" />
                    <span>WORLD 3 · THE END</span>
                  </div>

                  <h2 className="font-pixel text-3xl sm:text-5xl text-[#c084fc] mc-text-shadow-thick tracking-wider leading-none">
                    THE END
                  </h2>

                  <p className="font-pixel text-xs sm:text-sm text-white tracking-wider uppercase mc-text-shadow">
                    INNOVATE BEYOND BOUNDARIES
                  </p>

                  <p className="text-white/85 font-sans text-xs sm:text-sm leading-relaxed max-w-md bg-black/65 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                    Take on open-ended, future-focused challenges that push you to reimagine what&apos;s possible.
                    The End challenges you to think beyond limits and build solutions for a brighter tomorrow.
                  </p>

                  <button
                    type="button"
                    onClick={() => openWorldSlate('the-end')}
                    className="mt-1 mc-btn-dark border-[#9c38cf]/60 py-3 px-6 rounded font-pixel text-xs sm:text-sm tracking-wider flex items-center gap-2.5 cursor-pointer shadow-xl active:scale-95 transition-transform"
                  >
                    <span>VIEW PROBLEM STATEMENT</span>
                    <ArrowRight className="size-4" />
                  </button>
                </div>

                <div className="lg:col-span-5 flex flex-col items-end w-full">
                  <div className="mc-panel-end w-full max-w-sm p-4 sm:p-5 rounded-lg shadow-2xl">
                    <h3 className="font-pixel text-xs sm:text-sm text-[#e9d5ff] tracking-wider mb-3 flex items-center gap-2">
                      <Sparkles className="size-4 text-[#c084fc]" />
                      <span>THE END CHALLENGE</span>
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-white/90 font-sans mb-4">
                      <li className="flex items-start gap-2">
                        <span className="text-[#c084fc] font-pixel text-[10px] mt-0.5">◆</span>
                        <span>Future-focused problem spaces</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#c084fc] font-pixel text-[10px] mt-0.5">◆</span>
                        <span>Creative and unconventional solutions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#c084fc] font-pixel text-[10px] mt-0.5">◆</span>
                        <span>High-impact ideas for a better tomorrow</span>
                      </li>
                    </ul>
                    <button
                      type="button"
                      onClick={() => openWorldSlate('the-end')}
                      className="mc-btn-dark w-full py-2 px-3 font-pixel text-[10px] tracking-wider rounded border border-[#9c38cf]/50 cursor-pointer"
                    >
                      EXPLORE END TRACKS →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        </motion.div>
      </div>

      {/* Minecraft Deepslate Problem Statement Modal (opens & closes from any world view) */}
      <AnimatePresence>
        {activeSlateWorld && activeSlateTrack && slateWorld && (
          <div
            className="fixed inset-0 z-[130] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                sound.playClick()
                setSlateWorld(null)
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 22 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="world-slate-title"
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border-4 border-[#0e1015] bg-[#1d212b] p-6 shadow-[inset_3px_3px_0_#394052,inset_-3px_-3px_0_#0f1218,0_24px_60px_rgba(0,0,0,0.9)] sm:p-8"
            >
              <button
                type="button"
                onClick={() => {
                  sound.playClick()
                  setSlateWorld(null)
                }}
                aria-label="Close problem statement slate"
                className="absolute right-4 top-4 rounded border border-white/20 bg-black/60 p-2 text-white/70 transition-colors hover:text-white cursor-pointer"
              >
                <X className="size-4" />
              </button>

              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span
                  className="rounded px-2.5 py-1 font-pixel text-[10px] uppercase tracking-wider"
                  style={{
                    backgroundColor: `${activeSlateWorld.themeColor}25`,
                    color: activeSlateWorld.accentColor,
                    border: `1px solid ${activeSlateWorld.themeColor}`,
                  }}
                >
                  {activeSlateWorld.badge}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                  Deepslate Mission Board
                </span>
              </div>

              {/* Track selector pills inside the slate */}
              <div className="mb-5 flex flex-wrap gap-2">
                {activeSlateWorld.tracks.map((track, idx) => (
                  <button
                    key={track.code}
                    type="button"
                    onClick={() => {
                      sound.playClick()
                      setSlateTrackIndex(idx)
                    }}
                    className={`rounded border px-3 py-1.5 font-pixel text-[10px] transition cursor-pointer ${
                      idx === slateTrackIndex
                        ? 'border-[#ffdd59] bg-[#ffdd59]/15 text-[#ffdd59]'
                        : 'border-white/15 bg-black/40 text-white/65 hover:text-white'
                    }`}
                  >
                    {track.code}
                  </button>
                ))}
              </div>

              <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                {activeSlateTrack.category} · {activeSlateTrack.difficulty}
              </p>
              <h3 id="world-slate-title" className="mt-1 font-pixel text-base leading-relaxed text-white sm:text-xl">
                {activeSlateTrack.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/80">{activeSlateTrack.summary}</p>

              <div className="mt-5 rounded-lg border border-white/10 bg-black/35 p-4">
                <h4 className="mb-3 font-pixel text-[10px] uppercase tracking-wider text-[#77c73a]">
                  Key Objectives
                </h4>
                <ul className="space-y-2">
                  {activeSlateTrack.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-xs leading-5 text-white/85 sm:text-sm">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#77c73a]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <h4 className="mb-2 flex items-center gap-2 font-pixel text-[10px] uppercase tracking-wider text-[#ffaa00]">
                  <Code2 className="size-3.5" />
                  Recommended Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeSlateTrack.techFocus.map((tech) => (
                    <span key={tech} className="rounded border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-xs text-white/85">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 border-t border-white/10 pt-4 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={() => {
                    const targetWorld = slateWorld
                    sound.playClick()
                    setSlateWorld(null)
                    onOpenProblemStatement?.(targetWorld)
                  }}
                  className="mc-btn-stone rounded px-4 py-2.5 font-pixel text-[10px] uppercase tracking-wider cursor-pointer"
                >
                  Open All Tracks Below
                </button>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick()
                      setSlateWorld(null)
                    }}
                    className="mc-btn-dark rounded px-4 py-2.5 font-pixel text-[10px] uppercase tracking-wider cursor-pointer"
                  >
                    Close Slate
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playXpOrb()
                      onSelectTrack?.(activeSlateTrack.title)
                      setSlateWorld(null)
                    }}
                    className="mc-btn-wood inline-flex items-center justify-center gap-2 rounded px-5 py-2.5 font-pixel text-[10px] uppercase tracking-wider cursor-pointer"
                  >
                    Accept Quest
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Tri-Dimensional Master Achievement Banner */}
      <AnimatePresence>
        {achievementUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-4 sm:right-8 z-50 mc-panel p-4 rounded-lg flex items-center gap-4 border-2 border-[#f5cd2f] shadow-[0_0_25px_rgba(245,205,47,0.5)]"
          >
            <div className="size-10 rounded bg-[#ffdd59]/20 border border-[#ffdd59] flex items-center justify-center shrink-0">
              <Trophy className="size-6 text-[#ffdd59]" />
            </div>
            <div>
              <p className="font-pixel text-[10px] text-[#ffdd59] tracking-wider">
                ACHIEVEMENT GET!
              </p>
              <h4 className="font-pixel text-xs text-white">Tri-Dimensional Explorer</h4>
              <p className="text-[11px] text-white/70 font-sans">
                You surveyed Overworld, Nether, and The End.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAchievementUnlocked(false)}
              className="text-white/50 hover:text-white font-pixel text-xs ml-2 cursor-pointer"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
