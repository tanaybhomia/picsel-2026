'use client'

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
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

export function WelcomePrelude({ onEnterPortals, onExploreWorlds }: WelcomePreludeProps) {
  const containerRef = useRef<HTMLElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [activeBeat, setActiveBeat] = useState<0 | 1 | 2>(0)

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next: 0 | 1 | 2 = latest < 0.22 ? 0 : latest < 0.62 ? 1 : 2
    setActiveBeat((prev) => (prev === next ? prev : next))
  })

  // Silky spring smoothing so every scroll tick feels responsive and immediate
  const progress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 26,
    restDelta: 0.001,
  })

  // Real-asset dimensional backdrops crossfade & dolly as user scrolls
  const hubBgOpacity = useTransform(progress, [0, 0.25, 0.72, 1], [0.38, 0.14, 0.18, 0.65])
  const hubBgScale = useTransform(progress, [0, 0.5, 1], [1.1, 1.04, 1])

  const overworldBgOpacity = useTransform(progress, [0.12, 0.3, 0.5, 0.65], [0, 0.52, 0.45, 0])
  const overworldBgScale = useTransform(progress, [0.12, 0.65], [1.08, 1])

  const netherBgOpacity = useTransform(progress, [0.42, 0.58, 0.76, 0.9], [0, 0.52, 0.45, 0])
  const netherBgScale = useTransform(progress, [0.42, 0.9], [1.08, 1])

  const endBgOpacity = useTransform(progress, [0.68, 0.82, 0.94, 1], [0, 0.52, 0.35, 0])
  const endBgScale = useTransform(progress, [0.68, 1], [1.08, 1])

  // Real 3D Steve responds from pixel 1 of scroll (leaps forward into the worlds)
  const steveY = useTransform(progress, [0, 0.28, 0.6, 0.88, 1], [0, -36, -12, 34, 96])
  const steveX = useTransform(progress, [0, 0.35, 0.7, 1], [0, -18, 14, 0])
  const steveScale = useTransform(progress, [0, 0.28, 0.65, 1], [1, 1.08, 0.94, 0.74])
  const steveRotate = useTransform(progress, [0, 0.3, 0.65, 1], [0, -3, 2.5, 0])
  const steveOpacity = useTransform(progress, [0, 0.82, 1], [1, 0.95, 0.2])

  // Beat 1: Opening headline moves immediately on first scroll (no dead zone)
  const beat1Opacity = useTransform(progress, [0, 0.04, 0.24], [1, 0.98, 0])
  const beat1Y = useTransform(progress, [0, 0.24], [0, -56])

  // Beat 2: Flagship vision & real PICSEL floating-island key art
  const beat2Opacity = useTransform(progress, [0.16, 0.32, 0.56, 0.7], [0, 1, 1, 0])
  const beat2Y = useTransform(progress, [0.16, 0.32, 0.7], [56, 0, -48])

  // Beat 3: Three Real-World Cards leading straight into the Portal Sanctuary
  const beat3Opacity = useTransform(progress, [0.58, 0.74, 0.95, 1], [0, 1, 1, 0.85])
  const beat3Y = useTransform(progress, [0.58, 0.74, 1], [52, 0, -16])

  // Live Scroll Depth Progress Bar width
  const depthScaleX = useTransform(progress, [0, 1], [0.06, 1])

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
      className={`relative bg-[#06080d] text-white ${reducedMotion ? 'min-h-screen' : 'h-[280vh]'}`}
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-6 sm:pt-24 sm:pb-8">
        {/* Layer 1: Portal Sanctuary Real Backdrop */}
        <motion.div
          style={reducedMotion ? { opacity: 0.38 } : { opacity: hubBgOpacity, scale: hubBgScale }}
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

        {/* Layer 2: Overworld Real Backdrop */}
        {!reducedMotion && (
          <motion.div
            style={{ opacity: overworldBgOpacity, scale: overworldBgScale }}
            className="pointer-events-none absolute inset-0"
          >
            <Image
              src={assetPath('/picsel/clean-overworld.jpg')}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        )}

        {/* Layer 3: Nether Real Backdrop */}
        {!reducedMotion && (
          <motion.div
            style={{ opacity: netherBgOpacity, scale: netherBgScale }}
            className="pointer-events-none absolute inset-0"
          >
            <Image
              src={assetPath('/picsel/clean-nether.jpg')}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        )}

        {/* Layer 4: The End Real Backdrop */}
        {!reducedMotion && (
          <motion.div
            style={{ opacity: endBgOpacity, scale: endBgScale }}
            className="pointer-events-none absolute inset-0"
          >
            <Image
              src={assetPath('/picsel/clean-the-end.jpg')}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        )}

        {/* Deep Atmospheric Contrast Gradient */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,8,13,0.88)_0%,rgba(6,8,13,0.42)_48%,rgba(6,8,13,0.92)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_52%,transparent_10%,rgba(6,8,13,0.65)_85%)]" />

        {/* Top Prestige Organizer Bar */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 backdrop-blur-md">
            <Image
              src={assetPath('/picsel/spice-logo.png')}
              alt="SPICE — Students' Personality, Intellect and Creativity Enhancement"
              width={22}
              height={22}
              priority
              className="size-5 rounded-sm bg-white object-contain p-0.5"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/85">
              VESIT-MCA × SPICE · Flagship MCA Hackathon
            </span>
          </div>

          <button
            type="button"
            onClick={handleJumpToPortals}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/80 backdrop-blur-md transition hover:border-[#ffdd59] hover:text-white cursor-pointer"
          >
            <span>Skip to Portals</span>
            <ArrowDown aria-hidden="true" className="size-3" />
          </button>
        </div>

        {/* Center Stage: Scroll-Driven Real-Asset Choreography + Real 3D Steve */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 sm:px-6 lg:px-8">
          <div className="grid w-full items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left Column: 3 Responsive Scroll Beats */}
            <div className="relative min-h-[300px] sm:min-h-[340px] flex items-center">
              {/* Beat 1: Initial Arrival */}
              <motion.div
                style={reducedMotion ? undefined : { opacity: beat1Opacity, y: beat1Y }}
                className={`w-full ${!reducedMotion && activeBeat !== 0 ? 'pointer-events-none' : 'pointer-events-auto'}`}
              >
                <span className="inline-flex items-center gap-2 rounded border border-[#4dedf4]/35 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9beff5] backdrop-blur-md">
                  <Compass aria-hidden="true" className="size-3.5" />
                  Inaugural Flagship Edition · Nov 2026
                </span>

                <h1 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-[3.4rem]">
                  Are you ready to explore <span className="text-[#ffdd59]">new worlds?</span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
                  For the first time, VESIT-MCA and SPICE unite student builders for a 24-hour engineering sprint where
                  ideas become live, working prototypes.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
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

              {/* Beat 2: Flagship Message + Real Floating Island Key Art */}
              {!reducedMotion && (
                <motion.div
                  style={{ opacity: beat2Opacity, y: beat2Y }}
                  className="pointer-events-none absolute inset-0 flex flex-col justify-center"
                >
                  <div className="mb-4 flex items-center gap-4">
                    <div className="relative aspect-[16/10] w-40 shrink-0 overflow-hidden rounded-xl border border-[#ffdd59]/45 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.75)] sm:w-52">
                      <Image
                        src={assetPath('/picsel/picsel-floating-island.jpg')}
                        alt="PICSEL floating island logo"
                        fill
                        sizes="210px"
                        className="object-contain p-1"
                      />
                    </div>
                    <Picsel3DLogo className="items-start hidden sm:inline-flex scale-75 origin-left" />
                  </div>

                  <h2 className="font-display text-2xl font-bold leading-tight text-white drop-shadow-lg sm:text-4xl">
                    One flagship stage. <span className="text-[#ffdd59]">Three proving grounds.</span>
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
                    Gather real-world solutions in the <span className="text-[#88e33e] font-semibold">Overworld</span>,
                    architect high-stakes systems in the <span className="text-[#ff773d] font-semibold">Nether</span>,
                    and pioneer autonomous frontiers in <span className="text-[#d670ff] font-semibold">The End</span>.
                  </p>
                </motion.div>
              )}

              {/* Beat 3: Three Real-Asset World Cards Before Landing on Portals */}
              {!reducedMotion && (
                <motion.div
                  style={{ opacity: beat3Opacity, y: beat3Y }}
                  className={`absolute inset-0 flex flex-col justify-center ${
                    activeBeat === 2 ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ffdd59]">
                    Arriving at the Portal Sanctuary
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-white drop-shadow-lg sm:text-4xl">
                    Choose your dimension.
                  </h2>

                  <div className="mt-4 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-3.5">
                    {[
                      {
                        label: 'Overworld',
                        sub: 'Real-World Apps',
                        src: assetPath('/picsel/clean-overworld.jpg'),
                        border: '#77c73a',
                      },
                      {
                        label: 'Nether',
                        sub: 'High-Stakes Tech',
                        src: assetPath('/picsel/clean-nether.jpg'),
                        border: '#ff5722',
                      },
                      {
                        label: 'The End',
                        sub: 'Frontier AI',
                        src: assetPath('/picsel/clean-the-end.jpg'),
                        border: '#c084fc',
                      },
                    ].map((card) => (
                      <div
                        key={card.label}
                        className="overflow-hidden rounded-lg border bg-black/75 shadow-xl backdrop-blur-sm"
                        style={{ borderColor: `${card.border}80` }}
                      >
                        <div className="relative aspect-[16/10] w-full">
                          <Image src={card.src} alt={card.label} fill sizes="180px" className="object-cover" />
                        </div>
                        <div className="p-2">
                          <span className="block font-pixel text-[9px] text-white sm:text-[10px]">{card.label}</span>
                          <span className="mt-0.5 block font-mono text-[9px] text-white/65">{card.sub}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9beff5]">
                    Continue scrolling to step through the portals ↓
                  </p>
                </motion.div>
              )}
            </div>

            {/* Right Column: Real 3D Shader-Lit Steve Dropping In & Responding to Scroll */}
            <div className="relative flex flex-col items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 h-28 w-px bg-gradient-to-b from-transparent via-[#4dedf4]/70 to-transparent"
              />

              <motion.div
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '-55vh', scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 165,
                  damping: 19,
                  mass: 0.85,
                  delay: 0.08,
                }}
                style={
                  reducedMotion
                    ? undefined
                    : {
                        y: steveY,
                        x: steveX,
                        scale: steveScale,
                        rotate: steveRotate,
                        opacity: steveOpacity,
                      }
                }
                className="relative flex flex-col items-center"
              >
                <div className="relative h-56 w-44 sm:h-72 sm:w-56 lg:h-[340px] lg:w-[275px]">
                  <Image
                    src={assetPath('/picsel/steve-hero.png')}
                    alt="Steve equipped with diamond pickaxe ready to explore PICSEL worlds"
                    fill
                    priority
                    sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 275px"
                    className="object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
                  />
                </div>

                {/* Cyan Spawn Shockwave Ring */}
                <motion.div
                  aria-hidden="true"
                  initial={reducedMotion ? { opacity: 0.3, scale: 1 } : { opacity: 0, scale: 0.35 }}
                  animate={
                    reducedMotion
                      ? { opacity: 0.3, scale: 1 }
                      : { opacity: [0, 0.9, 0.32], scale: [0.35, 1.35, 1] }
                  }
                  transition={{ delay: 0.38, duration: 0.7, ease: 'easeOut' }}
                  className="-mt-4 h-5 w-44 rounded-[100%] border border-[#4dedf4]/65 bg-[#4dedf4]/15 blur-[1px] sm:w-52"
                />
              </motion.div>

              <div className="mt-1 rounded-lg border border-white/15 bg-black/75 px-4 py-2 text-center shadow-2xl backdrop-blur-md">
                <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#4dedf4]">
                  VESIT Campus · Chembur, Mumbai
                </span>
                <span className="mt-0.5 block font-pixel text-[9px] text-white/90">
                  SCROLL JOURNEY · 3 WORLDS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Depth Meter (Immediate Visual Feedback on Every Scroll Tick) */}
        <div className="relative z-20 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-md flex-col items-center gap-2">
            <div className="flex w-full items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-white/60">
              <span>01 · Arrival</span>
              <span>02 · Vision</span>
              <span>03 · Portals</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full border border-white/15 bg-black/70">
              <motion.div
                style={reducedMotion ? { scaleX: 1 } : { scaleX: depthScaleX }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#4dedf4] via-[#77c73a] to-[#ffdd59] shadow-[0_0_12px_rgba(77,237,244,0.65)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
