'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Compass, Sparkles, Trophy, Volume2, X } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { WorldId, WORLDS } from '@/lib/site'
import { sound } from '@/lib/sound'
import { EndBlockIcon, GrassBlockIcon, NetherBlockIcon, Picsel3DLogo } from './brand'
import { OpenWorldNpcs } from './open-world-npcs'
import { DimensionParticles } from './particles'

interface HeroPortalsProps {
  onOpenProblemStatement?: (worldId: 'overworld' | 'nether' | 'the-end') => void
  onOpenRegister?: () => void
  onReplayCutscene?: () => void
}

const WORLD_TRANSITIONS: Record<WorldId, { title: string; subtitle: string; image: string; accent: string }> = {
  hub: {
    title: 'PORTAL SANCTUARY',
    subtitle: 'THE JOURNEY BEGINS',
    image: '/picsel/clean-hub-portals.jpg',
    accent: '#d670ff',
  },
  overworld: {
    title: 'OVERWORLD',
    subtitle: 'A NEW WORLD AWAKENS',
    image: '/picsel/clean-overworld.jpg',
    accent: '#8de34d',
  },
  nether: {
    title: 'NETHER',
    subtitle: 'CROSSING INTO THE CRUCIBLE',
    image: '/picsel/clean-nether.jpg',
    accent: '#ff7043',
  },
  'the-end': {
    title: 'THE END',
    subtitle: 'BEYOND THE EDGE OF THE KNOWN',
    image: '/picsel/clean-the-end.jpg',
    accent: '#d58aff',
  },
}

export function HeroPortals({ onOpenProblemStatement, onOpenRegister, onReplayCutscene }: HeroPortalsProps) {
  const [currentView, setCurrentView] = useState<WorldId>('hub')
  const [visitedWorlds, setVisitedWorlds] = useState<Set<string>>(new Set())
  const [isWarping, setIsWarping] = useState(false)
  const [warpTarget, setWarpTarget] = useState<WorldId | null>(null)
  const [achievementUnlocked, setAchievementUnlocked] = useState(false)
  const [isInteractiveTour, setIsInteractiveTour] = useState(false)
  const warpTimers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    return () => warpTimers.current.forEach(clearTimeout)
  }, [])

  const handleTravelTo = (worldId: WorldId) => {
    if (worldId === currentView || isWarping) return

    sound.playPortalWarp()
    setWarpTarget(worldId)
    setIsWarping(true)

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const transitionDuration = prefersReducedMotion ? 0 : 1550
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

  return (
    <section id="home" className="relative isolate w-full bg-[#07090d] select-none overflow-hidden">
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

      {/* Main 16:9 Viewport Container */}
      <div className="relative mx-auto aspect-[16/9] min-h-[560px] max-h-[94vh] w-full overflow-hidden bg-[#07090d] shadow-2xl">
        {/* Floating Dimensional Particle System */}
        <DimensionParticles dimension={currentView} />

        {/* ========================================================================= */}
        {/* VIEW 1: THE HUB (Clean 3-Portals Background + Real Interactive UI on Top) */}
        {/* ========================================================================= */}
        {currentView === 'hub' && (
          <div className="relative size-full">
            {/* Clean Background Image (No text or buttons baked in) */}
            <motion.div
              initial={{ scale: 1.04 }}
              animate={{ scale: 1.0 }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
              className="relative size-full"
            >
              <Image
                src="/picsel/clean-hub-portals.jpg"
                alt="PICSEL Portal Sanctuary - Overworld, Nether, and The End"
                fill
                priority
                className="object-contain object-center"
              />
            </motion.div>

            {/* Subtle Atmospheric Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40 pointer-events-none" />

            <OpenWorldNpcs dimension="hub" />

            {/* REAL UI ON TOP (Crisp, Responsive, Accurate) */}
            <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 lg:p-8 pt-16 sm:pt-20 lg:pt-24 max-w-[1440px] mx-auto pointer-events-none">
              {/* Top Center: 3D PICSEL Logo & Dimension Pills */}
              <div className="flex flex-col items-center pointer-events-auto">
                <Picsel3DLogo />

                {/* 3 Dimension Badges */}
                <div className="mt-3 flex items-center justify-center gap-2 sm:gap-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 shadow-xl">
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

              {/* Center: Interactive Portal Shimmer Gates (Hover to highlight each world) */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-4xl w-full mx-auto h-[42%] my-auto pointer-events-auto">
                {/* Overworld Portal (Left) */}
                <button
                  type="button"
                  onClick={() => handleTravelTo('overworld')}
                  title="Step through the Overworld Portal"
                  aria-label="Enter the Overworld portal"
                  className="group relative flex size-full cursor-pointer flex-col items-center justify-end rounded-2xl pb-4 transition-transform duration-500 hover:scale-[1.015] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4dedf4]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[8%] top-[3%] bottom-[22%] scale-95 rounded-[48%] opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                    style={{
                      background: 'radial-gradient(ellipse, rgba(77,237,244,0.32) 0%, rgba(77,237,244,0.12) 42%, transparent 72%)',
                      boxShadow: 'inset 0 0 34px rgba(77,237,244,0.55), 0 0 38px rgba(77,237,244,0.42)',
                    }}
                  />
                  <span className="relative z-10 translate-y-2 whitespace-nowrap rounded border border-[#4dedf4]/50 bg-black/90 px-1.5 py-1.5 font-pixel text-[8px] text-[#4dedf4] opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:px-3 sm:text-xs">
                    ENTER OVERWORLD →
                  </span>
                </button>

                {/* Nether Portal (Center) */}
                <button
                  type="button"
                  onClick={() => handleTravelTo('nether')}
                  title="Step through the Nether Portal"
                  aria-label="Enter the Nether portal"
                  className="group relative flex size-full cursor-pointer flex-col items-center justify-end rounded-2xl pb-4 transition-transform duration-500 hover:scale-[1.015] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5722]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[8%] top-[3%] bottom-[22%] scale-95 rounded-[48%] opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                    style={{
                      background: 'radial-gradient(ellipse, rgba(255,87,34,0.34) 0%, rgba(255,87,34,0.13) 42%, transparent 72%)',
                      boxShadow: 'inset 0 0 34px rgba(255,87,34,0.55), 0 0 38px rgba(255,87,34,0.42)',
                    }}
                  />
                  <span className="relative z-10 translate-y-2 whitespace-nowrap rounded border border-[#ff5722]/50 bg-black/90 px-1.5 py-1.5 font-pixel text-[8px] text-[#ff5722] opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:px-3 sm:text-xs">
                    ENTER NETHER →
                  </span>
                </button>

                {/* The End Portal (Right) */}
                <button
                  type="button"
                  onClick={() => handleTravelTo('the-end')}
                  title="Step through The End Portal"
                  aria-label="Enter The End portal"
                  className="group relative flex size-full cursor-pointer flex-col items-center justify-end rounded-2xl pb-4 transition-transform duration-500 hover:scale-[1.015] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d670ff]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[8%] top-[3%] bottom-[22%] scale-95 rounded-[48%] opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                    style={{
                      background: 'radial-gradient(ellipse, rgba(214,112,255,0.34) 0%, rgba(214,112,255,0.13) 42%, transparent 72%)',
                      boxShadow: 'inset 0 0 34px rgba(214,112,255,0.58), 0 0 38px rgba(214,112,255,0.45)',
                    }}
                  />
                  <span className="relative z-10 translate-y-2 whitespace-nowrap rounded border border-[#d670ff]/50 bg-black/90 px-1.5 py-1.5 font-pixel text-[8px] text-[#d670ff] opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:px-3 sm:text-xs">
                    ENTER THE END →
                  </span>
                </button>
              </div>

              {/* Bottom: Authentic Minecraft 3D GUI Buttons & XP Bar */}
              <div className="flex flex-col items-center gap-3 w-full pointer-events-auto">
                {/* 3 Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 w-full max-w-xl">
                  {/* PLAY Button */}
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick()
                      onReplayCutscene?.()
                    }}
                    className="w-full sm:w-auto min-w-[170px] mc-btn-wood py-2.5 px-6 rounded font-pixel text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 transition-transform"
                  >
                    <span className="text-[#ffdd59]">▶</span>
                    <span>PLAY STORY</span>
                  </button>

                  {/* EXPLORE WORLDS Button */}
                  <button
                    type="button"
                    onClick={() => onOpenProblemStatement?.('overworld')}
                    className="w-full sm:w-auto min-w-[190px] mc-btn-stone py-2.5 px-5 rounded font-pixel text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 transition-transform"
                  >
                    <span>🌐</span>
                    <span>EXPLORE WORLDS</span>
                  </button>

                  {/* HOW TO PARTICIPATE Button */}
                  <a
                    href="#timeline"
                    onClick={() => sound.playClick()}
                    className="w-full sm:w-auto min-w-[190px] mc-btn-dark py-2.5 px-4 rounded font-pixel text-xs tracking-wider flex items-center justify-center gap-2 text-center cursor-pointer shadow-lg active:scale-95 transition-transform"
                  >
                    <span>HOW TO PARTICIPATE</span>
                    <span>&gt;</span>
                  </a>
                </div>

                {/* Bottom HUD: Worlds Explored XP Tracker */}
                <div className="w-full max-w-xl flex items-center justify-between gap-3 pt-1">
                  {/* Worlds Explored XP Counter */}
                  <div className="ml-auto flex items-center gap-2 bg-black/80 backdrop-blur-md px-3.5 py-1 rounded-lg border border-white/15 shadow-md">
                    <span className="font-pixel text-[10px] text-white">
                      WORLDS EXPLORED: {exploredCount}/3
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
        {/* VIEW 2: OVERWORLD (Clean Background + Authentic Styled Overworld UI) */}
        {/* ========================================================================= */}
        {currentView === 'overworld' && (
          <div className="relative size-full">
            <Image
              src="/picsel/clean-overworld.jpg"
              alt="World 1 - Overworld - Explore Real-World Challenges"
              fill
              priority
              className="world-background world-background--overworld object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />

            <OpenWorldNpcs dimension="overworld" />

            {/* Real Clean UI on Top */}
            <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 lg:p-8 pt-16 sm:pt-20 lg:pt-24 max-w-[1440px] mx-auto pointer-events-none">
              {/* Floating Dimension Switcher Bar */}
              <div className="flex items-center justify-between w-full pointer-events-auto">
                <button
                  type="button"
                  onClick={() => handleTravelTo('hub')}
                  className="mc-btn-stone px-3.5 py-1.5 sm:px-4 sm:py-2 rounded font-pixel text-[10px] sm:text-xs flex items-center gap-2 cursor-pointer shadow-xl"
                >
                  <ArrowLeft className="size-3.5" />
                  <span>◄ PORTAL HUB</span>
                </button>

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

              {/* Main Content: Left Details + Right Signboard */}
              <div className="grid lg:grid-cols-12 gap-6 items-end pb-2 pointer-events-auto">
                {/* Left: 3D Title & CTA */}
                <div className="lg:col-span-7 flex flex-col items-start gap-3">
                  <div className="px-3 py-1 rounded bg-[#2b4c1a]/90 border border-[#5da433] text-[#88e33e] font-pixel text-[10px] shadow-md">
                    WORLD 1 · OVERWORLD
                  </div>

                  <h2 className="font-pixel text-3xl sm:text-5xl text-white mc-text-shadow tracking-wider leading-none">
                    OVERWORLD
                  </h2>

                  <p className="font-pixel text-xs sm:text-sm text-[#ffdd59] tracking-wider uppercase mc-text-shadow">
                    EXPLORE REAL-WORLD CHALLENGES
                  </p>

                  <p className="text-white/85 font-sans text-xs sm:text-sm leading-relaxed max-w-md bg-black/60 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                    Take on real-world, ground-level challenges that impact everyday life. From smart campus
                    utilities to accessible tools, the Overworld is your sandbox.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick()
                      onOpenProblemStatement?.('overworld')
                    }}
                    className="mt-2 mc-btn-wood py-3 px-6 rounded font-pixel text-xs sm:text-sm tracking-wider flex items-center gap-2.5 cursor-pointer shadow-xl active:scale-95 transition-transform"
                  >
                    <span>VIEW FULL PROBLEM STATEMENT</span>
                    <ArrowRight className="size-4" />
                  </button>
                </div>

                {/* Right: Wooden Signboard */}
                <div className="lg:col-span-5 flex flex-col items-end gap-3 w-full">
                  {/* Oak Wood Signboard Widget */}
                  <div className="mc-signboard w-full max-w-sm p-4 sm:p-5 rounded-lg border-2 border-[#3e240a] text-[#291705] shadow-2xl">
                    <h3 className="font-pixel text-xs sm:text-sm font-bold tracking-wider mb-2 text-[#241303]">
                      Overworld Challenge
                    </h3>
                    <ul className="text-xs sm:text-sm font-medium space-y-1 mb-4 text-[#2d1907]">
                      <li>• Real-world problems.</li>
                      <li>• Practical solutions.</li>
                      <li>• Lasting impact.</li>
                    </ul>
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick()
                        onOpenProblemStatement?.('overworld')
                      }}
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
        {/* VIEW 3: NETHER (Clean Background + Authentic Styled Nether UI) */}
        {/* ========================================================================= */}
        {currentView === 'nether' && (
          <div className="relative size-full">
            <Image
              src="/picsel/clean-nether.jpg"
              alt="World 2 - Nether - Build Bolder Solutions"
              fill
              priority
              className="world-background world-background--nether object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />

            <OpenWorldNpcs dimension="nether" />

            {/* Real Clean UI on Top */}
            <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 lg:p-8 pt-16 sm:pt-20 lg:pt-24 max-w-[1440px] mx-auto pointer-events-none">
              {/* Floating Dimension Switcher Bar */}
              <div className="flex items-center justify-between w-full pointer-events-auto">
                <button
                  type="button"
                  onClick={() => handleTravelTo('hub')}
                  className="mc-btn-stone px-3.5 py-1.5 sm:px-4 sm:py-2 rounded font-pixel text-[10px] sm:text-xs flex items-center gap-2 cursor-pointer shadow-xl"
                >
                  <ArrowLeft className="size-3.5" />
                  <span>◄ PORTAL HUB</span>
                </button>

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

              {/* Main Content: Left Details */}
              <div className="grid lg:grid-cols-12 gap-6 items-end pb-2 pointer-events-auto">
                {/* Left: 3D Title & CTA */}
                <div className="lg:col-span-7 flex flex-col items-start gap-3">
                  <div className="px-3 py-1 rounded bg-[#4a1814]/90 border border-[#e64326] text-[#ff773d] font-pixel text-[10px] shadow-md">
                    WORLD 2 · NETHER
                  </div>

                  <h2 className="font-pixel text-3xl sm:text-5xl text-[#ff5722] mc-text-shadow-thick tracking-wider leading-none">
                    NETHER
                  </h2>

                  <p className="font-pixel text-xs sm:text-sm text-[#ffdd59] tracking-wider uppercase mc-text-shadow">
                    BUILD BOLDER SOLUTIONS
                  </p>

                  <p className="text-white/85 font-sans text-xs sm:text-sm leading-relaxed max-w-md bg-black/60 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                    Take on complex, high-stakes challenges that push you to think beyond the obvious. The Nether
                    challenges you to design bold, innovative solutions for real-world problems.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick()
                      onOpenProblemStatement?.('nether')
                    }}
                    className="mt-2 mc-btn-wood py-3 px-6 rounded font-pixel text-xs sm:text-sm tracking-wider flex items-center gap-2.5 cursor-pointer shadow-xl active:scale-95 transition-transform"
                  >
                    <span>VIEW PROBLEM STATEMENT</span>
                    <ArrowRight className="size-4" />
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 4: THE END (Clean Background + Authentic Styled The End UI) */}
        {/* ========================================================================= */}
        {currentView === 'the-end' && (
          <div className="relative size-full">
            <Image
              src="/picsel/clean-the-end.jpg"
              alt="World 3 - The End - Innovate Beyond Boundaries"
              fill
              priority
              className="world-background world-background--the-end object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />

            <OpenWorldNpcs dimension="the-end" />

            {/* Real Clean UI on Top */}
            <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 lg:p-8 pt-16 sm:pt-20 lg:pt-24 max-w-[1440px] mx-auto pointer-events-none">
              {/* Floating Dimension Switcher Bar */}
              <div className="flex items-center justify-between w-full pointer-events-auto">
                <button
                  type="button"
                  onClick={() => handleTravelTo('hub')}
                  className="mc-btn-stone px-3.5 py-1.5 sm:px-4 sm:py-2 rounded font-pixel text-[10px] sm:text-xs flex items-center gap-2 cursor-pointer shadow-xl"
                >
                  <ArrowLeft className="size-3.5" />
                  <span>◄ PORTAL HUB</span>
                </button>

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

              {/* Main Content: Left Details + Right Obsidian Card */}
              <div className="grid lg:grid-cols-12 gap-6 items-end pb-2 pointer-events-auto">
                {/* Left: 3D Title & CTA */}
                <div className="lg:col-span-7 flex flex-col items-start gap-3">
                  <div className="px-3 py-1 rounded bg-[#35164d]/90 border border-[#9c38cf] text-[#d670ff] font-pixel text-[10px] shadow-md">
                    WORLD 3 · THE END
                  </div>

                  <h2 className="font-pixel text-3xl sm:text-5xl text-[#c084fc] mc-text-shadow-thick tracking-wider leading-none">
                    THE END
                  </h2>

                  <p className="font-pixel text-xs sm:text-sm text-[#ffdd59] tracking-wider uppercase mc-text-shadow">
                    INNOVATE BEYOND BOUNDARIES
                  </p>

                  <p className="text-white/85 font-sans text-xs sm:text-sm leading-relaxed max-w-md bg-black/60 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                    Take on open-ended, future-focused challenges that push you to reimagine what&apos;s possible.
                    The End challenges you to think beyond limits and build solutions for a brighter tomorrow.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick()
                      onOpenProblemStatement?.('the-end')
                    }}
                    className="mt-2 mc-btn-wood py-3 px-6 rounded font-pixel text-xs sm:text-sm tracking-wider flex items-center gap-2.5 cursor-pointer shadow-xl active:scale-95 transition-transform"
                  >
                    <span>VIEW PROBLEM STATEMENT</span>
                    <ArrowRight className="size-4" />
                  </button>
                </div>

                {/* Right: The End Challenge Obsidian Panel */}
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
                      onClick={() => {
                        sound.playClick()
                        onOpenProblemStatement?.('the-end')
                      }}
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
      </div>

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
