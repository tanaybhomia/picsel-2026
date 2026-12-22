'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Compass } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { assetPath } from '@/lib/site'
import { sound } from '@/lib/sound'
import { DimensionParticles } from './particles'

interface WelcomePreludeProps {
  onEnterPortals?: () => void
  onExploreWorlds?: () => void
}

interface BoardData {
  id: number
  checkpoint: string
  title: string
  body: string
  accent: string
  leftPercent: string
  scrollTarget: number
}

const MINECRAFT_BOARDS: BoardData[] = [
  {
    id: 0,
    checkpoint: 'BOARD 01 · SPAWN POINT',
    title: 'Are you ready to explore new worlds?',
    body: 'Welcome to PICSEL 2026 — VESIT-MCA & SPICE’s inaugural flagship 24-hour hackathon. Scroll gently to walk the valley path.',
    accent: '#8be23e',
    leftPercent: '12%',
    scrollTarget: 0.14,
  },
  {
    id: 1,
    checkpoint: 'BOARD 02 · THE VISION',
    title: 'Flagship Engineering, Not Slide Decks.',
    body: 'Built for MCA & student innovators ready to leave textbooks behind, architect real systems, and ship live working software.',
    accent: '#ffdd59',
    leftPercent: '45%',
    scrollTarget: 0.5,
  },
  {
    id: 2,
    checkpoint: 'BOARD 03 · THE GATEWAYS',
    title: 'Three Worlds Await Ahead.',
    body: 'Overworld (Real-World Impact), Nether (High-Stakes Systems), and The End (Frontier AI). Step ahead to spawn into the Portal Sanctuary!',
    accent: '#4dedf4',
    leftPercent: '74%',
    scrollTarget: 0.84,
  },
]

export function WelcomePrelude({ onEnterPortals, onExploreWorlds }: WelcomePreludeProps) {
  const containerRef = useRef<HTMLElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [activeBoard, setActiveBoard] = useState<0 | 1 | 2>(0)
  const [facing, setFacing] = useState<1 | -1>(1)
  const [landed, setLanded] = useState(false)
  const [portalHandoff, setPortalHandoff] = useState(false)
  const prevProgressRef = useRef(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReducedMotion(prefersReduced)
    const impactTimer = window.setTimeout(() => setLanded(true), prefersReduced ? 50 : 480)
    return () => window.clearTimeout(impactTimer)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Crisp, responsive smoothing without laggy mushiness
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 210,
    damping: 30,
    restDelta: 0.001,
  })

  // Determine active board (generous ~1/3 plateau per board!) and walk direction
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const delta = latest - prevProgressRef.current
    if (Math.abs(delta) > 0.002) {
      setFacing(delta > 0 ? 1 : -1)
    }
    prevProgressRef.current = latest

    const nextBoard: 0 | 1 | 2 = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2
    setActiveBoard((prev) => {
      if (prev !== nextBoard) {
        sound.playClick()
      }
      return nextBoard
    })
    setPortalHandoff(latest >= 0.88)
  })

  // Gentle side-scrolling valley pan as Steve advances left -> right
  const valleyX = useTransform(smoothProgress, [0, 1], ['0%', '-6%'])

  // Steve's horizontal travel across the cobblestone terrace
  const steveLeft = useTransform(smoothProgress, [0, 0.34, 0.68, 0.94], ['9%', '36%', '65%', '76%'])

  // Parabolic Minecraft jump arcs while scrolling forward OR backward!
  const steveHopY = useTransform(smoothProgress, (p) => {
    if (reducedMotion) return 0
    // 6 full parabolic hops across the path; each hop rises up to -66px
    const wave = Math.abs(Math.sin(p * Math.PI * 6))
    // Damping near resting plateaus so Steve stands cleanly at the center of each board
    return -wave * 64
  })

  // Slight forward lean while hopping
  const steveTilt = useTransform(smoothProgress, (p) => {
    if (reducedMotion) return 0
    return Math.sin(p * Math.PI * 12) * 5 * facing
  })

  // Twilight / portal-gate handoff vignette at the very end of the welcome path
  const handoffOverlayOpacity = useTransform(smoothProgress, [0.85, 1], [0, 0.72])
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0.05, 1])

  const jumpToCheckpoint = (targetProgress: number) => {
    const el = containerRef.current
    if (!el) return
    sound.playClick()
    const maxScroll = el.offsetHeight - window.innerHeight
    const targetY = el.offsetTop + maxScroll * targetProgress
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  const handleJumpToPortals = () => {
    sound.playPortalWarp()
    onEnterPortals?.()
  }

  const handleJumpToWorlds = () => {
    sound.playClick()
    onExploreWorlds?.()
  }

  const currentBoard = MINECRAFT_BOARDS[activeBoard]

  return (
    <section
      ref={containerRef}
      id="welcome"
      aria-label="PICSEL cinematic introduction"
      className={`relative bg-[#070a10] text-white ${reducedMotion ? 'min-h-screen' : 'h-[540vh]'}`}
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-5 sm:pt-24 sm:pb-7">
        {/* Lively Dedicated Welcome Valley Backdrop with Side-Scrolling Parallax */}
        <motion.div
          style={reducedMotion ? undefined : { x: valleyX }}
          className="pointer-events-none absolute -inset-x-[6%] inset-y-0"
        >
          <Image
            src={assetPath('/picsel/welcome-valley.jpg')}
            alt="Lively sunlit Minecraft spawn valley with floating islands and cobblestone terrace"
            fill
            priority
            sizes="115vw"
            className="object-cover object-bottom"
          />
        </motion.div>

        {/* Live Floating Spores / Cherry & Sunbeam Particles */}
        <DimensionParticles dimension="overworld" className="opacity-85" />

        {/* Subtle Top/Bottom Gradient for Crisp HUD & Board Legibility */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,16,0.72)_0%,rgba(7,10,16,0.12)_32%,rgba(7,10,16,0.18)_68%,rgba(7,10,16,0.86)_100%)]" />

        {/* Portal Sanctuary Handoff Dimmer at end of path */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: handoffOverlayOpacity }}
            className="pointer-events-none absolute inset-0 z-10 bg-[#07090d]"
          />
        )}

        {/* Top Bar: SPICE × VESIT-MCA Badge + Skip */}
        <div className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2.5 rounded-lg border border-white/20 bg-black/70 px-3.5 py-1.5 backdrop-blur-md shadow-lg">
            <Image
              src={assetPath('/picsel/spice-logo.png')}
              alt="SPICE — Students' Personality, Intellect and Creativity Enhancement"
              width={22}
              height={22}
              priority
              className="size-5 rounded-sm bg-white object-contain p-0.5"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/90">
              VESIT-MCA × SPICE · Flagship Hackathon
            </span>
          </div>

          <button
            type="button"
            onClick={handleJumpToPortals}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-black/75 px-3.5 py-1.5 font-pixel text-[9px] uppercase tracking-wider text-[#ffdd59] backdrop-blur-md transition hover:border-[#ffdd59] hover:text-white cursor-pointer shadow-lg"
          >
            <span>Skip to Portals</span>
            <ArrowDown aria-hidden="true" className="size-3" />
          </button>
        </div>

        {/* Middle Stage: Spawned Minecraft Signboards + Landing/Hopping Steve */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 pt-4 sm:px-6 lg:px-8">
          {/* Upper/Mid Area: Spawned Minecraft Wooden Signboard */}
          <div className="my-auto flex w-full justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBoard.id}
                initial={{ opacity: 0, y: 56, scale: 0.86 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -26, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className="relative flex w-full max-w-2xl flex-col items-center"
              >
                {/* Minecraft Wooden Board Plaque */}
                <div className="w-full rounded-xl border-4 border-[#3a220c] bg-[#b5874c] p-5 text-[#221305] shadow-[inset_3px_3px_0_rgba(255,234,194,0.42),inset_-3px_-3px_0_rgba(74,42,14,0.45),0_20px_50px_rgba(0,0,0,0.72)] sm:p-7"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, transparent, transparent 22px, rgba(58,34,12,0.09) 22px, rgba(58,34,12,0.09) 24px), linear-gradient(180deg, #c89c61 0%, #a97a40 100%)',
                  }}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#6e451c]/40 pb-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded bg-[#231407] px-2.5 py-1 font-pixel text-[9px] tracking-wider" style={{ color: currentBoard.accent }}>
                      <Compass aria-hidden="true" className="size-3" />
                      {currentBoard.checkpoint}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#3b220b]">
                      {activeBoard + 1} / {MINECRAFT_BOARDS.length}
                    </span>
                  </div>

                  <h1 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#1a0e04] sm:text-4xl">
                    {currentBoard.title}
                  </h1>

                  <p className="mt-3 text-sm font-medium leading-6 text-[#2c1908] sm:text-base sm:leading-7">
                    {currentBoard.body}
                  </p>

                  {activeBoard === 2 && (
                    <div className="mt-4 flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={handleJumpToPortals}
                        className="mc-btn-wood inline-flex items-center gap-2 rounded px-5 py-2.5 font-pixel text-[10px] uppercase tracking-wider cursor-pointer"
                      >
                        <span>Spawn Portal Sanctuary</span>
                        <ArrowDown aria-hidden="true" className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleJumpToWorlds}
                        className="mc-btn-dark inline-flex items-center gap-2 rounded px-4 py-2.5 font-pixel text-[10px] uppercase tracking-wider cursor-pointer"
                      >
                        <span>Problem Statements</span>
                        <ArrowRight aria-hidden="true" className="size-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Wooden Signpost Stem anchored down toward the path */}
                <div
                  aria-hidden="true"
                  className="h-7 w-5 border-x-2 border-b-2 border-[#3a220c] bg-gradient-to-r from-[#8f6232] via-[#ab7942] to-[#714920] shadow-lg sm:h-9"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Foreground Cobblestone Terrace Track where Steve Drops & Hops */}
          <div className="relative h-44 w-full sm:h-52">
            {/* Checkpoint Flag Markers along the ground */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-5">
              {MINECRAFT_BOARDS.map((board, idx) => (
                <div
                  key={board.id}
                  style={{ left: board.leftPercent }}
                  className="absolute bottom-0 -translate-x-1/2 flex flex-col items-center"
                >
                  <span
                    className={`size-3 rotate-45 border border-black transition-all duration-300 ${
                      activeBoard === idx
                        ? 'scale-125 shadow-[0_0_12px_currentColor]'
                        : 'opacity-45'
                    }`}
                    style={{ backgroundColor: board.accent, color: board.accent }}
                  />
                </div>
              ))}
            </div>

            {/* Real 3D Steve: Gravity Drop on Load + Parabolic Scroll Jumps Forward/Backward */}
            <motion.div
              style={
                reducedMotion
                  ? { left: '12%' }
                  : { left: steveLeft, y: steveHopY, rotate: steveTilt }
              }
              className="pointer-events-none absolute bottom-3 -translate-x-1/2"
            >
              {/* Gravity Drop-In Wrapper (accelerates down like real Minecraft gravity, then squashes on impact!) */}
              <motion.div
                initial={
                  reducedMotion
                    ? { y: 0, scaleX: 1, scaleY: 1 }
                    : { y: '-68vh', scaleX: 0.92, scaleY: 1.08 }
                }
                animate={{
                  y: 0,
                  scaleX: landed ? [1.14, 0.97, 1] : 1,
                  scaleY: landed ? [0.84, 1.04, 1] : 1,
                }}
                transition={{
                  y: { duration: reducedMotion ? 0.05 : 0.48, ease: [0.55, 0.0, 0.95, 0.98] },
                  scaleX: { duration: 0.28, ease: 'easeOut' },
                  scaleY: { duration: 0.28, ease: 'easeOut' },
                }}
                className="relative flex flex-col items-center"
              >
                <div
                  style={{ transform: `scaleX(${facing})` }}
                  className="relative h-36 w-28 transition-transform duration-150 sm:h-44 sm:w-36"
                >
                  <Image
                    src={assetPath('/picsel/steve-hero.png')}
                    alt="Steve exploring the PICSEL valley path"
                    fill
                    priority
                    sizes="(max-width: 640px) 112px, 144px"
                    className="object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.85)]"
                  />
                </div>

                {/* Ground Impact Dust Burst when Steve lands */}
                {landed && !reducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0.95, scale: 0.4 }}
                    animate={{ opacity: 0, scale: 1.7 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    className="absolute -bottom-1 h-4 w-28 rounded-full border-2 border-[#d9c198]/70 bg-[#b89b65]/30 blur-[1px]"
                  />
                )}

                {/* Ground Shadow */}
                <div aria-hidden="true" className="-mt-2 h-2.5 w-20 rounded-full bg-black/65 blur-[2px]" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Game HUD: Checkpoint Selector + Slow Scroll Progress */}
        <div className="relative z-30 mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border-2 border-black bg-[#10141c]/90 px-4 py-2.5 shadow-2xl backdrop-blur-md">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {MINECRAFT_BOARDS.map((board, idx) => (
                  <button
                    key={board.id}
                    type="button"
                    onClick={() => jumpToCheckpoint(board.scrollTarget)}
                    className={`rounded px-2.5 py-1 font-pixel text-[8px] uppercase tracking-wider transition cursor-pointer sm:text-[9px] ${
                      activeBoard === idx
                        ? 'bg-white/15 text-white border border-white/30'
                        : 'text-white/55 hover:text-white'
                    }`}
                  >
                    0{idx + 1} · {idx === 0 ? 'Spawn' : idx === 1 ? 'Vision' : 'Gateways'}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[10px] text-[#ffdd59]">
                {portalHandoff ? 'Portal Sanctuary Ready ↓' : 'Scroll slowly to hop forward · Scroll up to hop back'}
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-sm border border-black bg-[#07090d]">
              <motion.div
                style={reducedMotion ? { scaleX: 1 } : { scaleX: progressBarScaleX }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#8be23e] via-[#ffdd59] to-[#4dedf4] shadow-[0_0_10px_#8be23e]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
