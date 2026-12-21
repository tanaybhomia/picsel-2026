'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, FastForward, Play, RotateCcw } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { assetPath } from '@/lib/site'
import { sound } from '@/lib/sound'
import { Picsel3DLogo } from './brand'

interface CutsceneProps {
  onComplete: () => void
  onExploreWorlds?: () => void
}

type CutsceneStep = 'spice' | 'ready' | 'logo' | 'vision' | 'steve-leap' | 'steve-end' | 'title'

const BACKGROUNDS = {
  opening: assetPath('/picsel/clean-hub-portals.jpg'),
  overworld: assetPath('/picsel/clean-overworld.jpg'),
  nether: assetPath('/picsel/clean-nether.jpg'),
  end: assetPath('/picsel/clean-the-end.jpg'),
}

const PANORAMA_BACKGROUNDS = [
  BACKGROUNDS.opening,
  BACKGROUNDS.overworld,
  BACKGROUNDS.nether,
  BACKGROUNDS.end,
]

function SteveSprite() {
  return (
    <svg viewBox="0 0 32 48" aria-hidden="true" className="size-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.85)]">
      <path fill="#513323" d="M5 2h22v15H5z" />
      <path fill="#d9a47c" d="M7 7h18v15H7z" />
      <path fill="#26333d" d="M7 21h18v16H7z" />
      <path fill="#315c8a" d="M8 22h16v13H8z" />
      <path fill="#b78059" d="M3 23h5v14H3zm21 0h5v14h-5z" />
      <path fill="#28303b" d="M8 36h7v10H8zm9 0h7v10h-7z" />
      <path fill="#1c222b" d="M6 44h10v3H6zm10 0h10v3H16z" />
      <path fill="#26333d" d="M10 12h4v3h-4zm9 0h4v3h-4z" />
    </svg>
  )
}

export function Cutscene({ onComplete, onExploreWorlds }: CutsceneProps) {
  const [step, setStep] = useState<CutsceneStep>('spice')
  const [reducedMotion, setReducedMotion] = useState(false)
  const [panoramaIndex, setPanoramaIndex] = useState(0)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReducedMotion(prefersReducedMotion)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        sound.playClick()
        onComplete()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onComplete])

  useEffect(() => {
    const schedule: { delay: number; next: CutsceneStep; sfx?: 'warp' | 'xp' | 'level' }[] = reducedMotion
      ? [
          { delay: 950, next: 'ready', sfx: 'xp' },
          { delay: 1900, next: 'logo', sfx: 'warp' },
          { delay: 2900, next: 'vision' },
          { delay: 4200, next: 'steve-leap', sfx: 'warp' },
          { delay: 5400, next: 'steve-end', sfx: 'warp' },
          { delay: 6700, next: 'title', sfx: 'level' },
        ]
      : [
          // 1. SPICE logo swirls on load for ~1 sec
          { delay: 1100, next: 'ready', sfx: 'xp' },
          // 2. "Are you ready to explore new worlds?"
          { delay: 3000, next: 'logo', sfx: 'warp' },
          // 3. PICSEL Logo for this year
          { delay: 5100, next: 'vision' },
          // 4-5. Fades to the back + small vision message
          { delay: 8000, next: 'steve-leap', sfx: 'warp' },
          // 10. Steve jumps between worlds
          { delay: 10600, next: 'steve-end', sfx: 'warp' },
          // 11. Gets stopped inside The End
          { delay: 13200, next: 'title', sfx: 'level' },
        ]

    const timers = schedule.map(({ delay, next, sfx }) =>
      window.setTimeout(() => {
        if (sfx === 'warp') sound.playPortalWarp()
        else if (sfx === 'xp') sound.playXpOrb()
        else if (sfx === 'level') sound.playLevelUp()
        setStep(next)
      }, delay),
    )

    return () => timers.forEach(window.clearTimeout)
  }, [reducedMotion])

  // Continuous Minecraft panorama video-feel loop on the Title Card
  useEffect(() => {
    if (step !== 'title' || reducedMotion) return
    const interval = window.setInterval(() => {
      setPanoramaIndex((index) => (index + 1) % PANORAMA_BACKGROUNDS.length)
    }, 5200)
    return () => window.clearInterval(interval)
  }, [reducedMotion, step])

  const handlePlay = () => {
    sound.playClick()
    onComplete()
  }

  const handleExplore = () => {
    sound.playClick()
    onExploreWorlds?.()
    onComplete()
  }

  const background =
    step === 'title'
      ? PANORAMA_BACKGROUNDS[panoramaIndex]
      : step === 'steve-leap'
        ? BACKGROUNDS.nether
        : step === 'steve-end'
          ? BACKGROUNDS.end
          : BACKGROUNDS.opening

  const showFloatingLogoBackdrop = step === 'logo' || step === 'vision'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      role="dialog"
      aria-modal="true"
      aria-label="PICSEL cinematic introduction"
      className="fixed inset-0 z-[200] flex flex-col overflow-hidden bg-black text-white"
    >
      {/* Dynamic Minecraft Panorama / Video-like Panning Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={background}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{
            opacity: step === 'spice' ? 0.14 : step === 'title' ? 0.48 : 0.85,
            scale: reducedMotion ? 1 : step === 'title' ? [1.02, 1.1] : 1.03,
            x: reducedMotion ? 0 : step === 'title' ? ['-1.5%', '1.5%'] : 0,
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: reducedMotion ? 0.2 : 0.9 },
            scale: { duration: step === 'title' ? 5.2 : 2.2, ease: 'easeInOut' },
            x: { duration: 5.2, ease: 'easeInOut' },
          }}
          className="absolute inset-0"
        >
          <Image src={background} alt="" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>

      {/* Atmospheric Vignette */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.65)_0%,rgba(0,0,0,0.28)_45%,rgba(0,0,0,0.9)_100%)]" />

      {/* PICSEL Logo Rising Then Fading Into the Back for the Vision Message */}
      <AnimatePresence>
        {showFloatingLogoBackdrop && (
          <motion.div
            key="picsel-logo-backdrop"
            initial={{ opacity: 0, scale: 0.78, y: 20, filter: 'blur(8px)' }}
            animate={{
              opacity: step === 'vision' ? 0.18 : 1,
              scale: step === 'vision' ? 0.88 : 1,
              y: step === 'vision' ? -24 : 0,
              filter: step === 'vision' ? 'blur(3px)' : 'blur(0px)',
            }}
            exit={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
            transition={{ duration: reducedMotion ? 0.2 : 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center px-4"
          >
            <div className="relative aspect-[16/9] w-[min(86vw,560px)] overflow-hidden rounded-2xl border border-[#ffdd59]/45 bg-white/95 p-2 shadow-[0_0_80px_rgba(255,221,89,0.25)]">
              <Image
                src={assetPath('/picsel/picsel-floating-island.jpg')}
                alt="PICSEL floating island logo — Three Worlds. One Big Idea."
                fill
                priority
                sizes="(max-width: 640px) 86vw, 560px"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Steve Jumping Between Worlds -> Stopped in The End */}
      {step === 'steve-leap' && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-10vw', y: 0 }}
          animate={{ x: ['10vw', '46vw', '74vw'], y: [0, -48, 0, -34, 0] }}
          transition={{ duration: reducedMotion ? 0.3 : 2.3, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-[24%] left-0 z-10 size-14 sm:size-20"
        >
          <SteveSprite />
        </motion.div>
      )}

      {step === 'steve-end' && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ x: '68vw', y: 0, scale: 1 }}
            animate={{ x: '68vw', y: 0, scale: [1, 1.04, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="pointer-events-none absolute bottom-[24%] left-0 z-10 size-14 sm:size-20"
          >
            <SteveSprite />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.9 }}
            animate={{ opacity: 0.82, x: 0, scale: 1 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.9 }}
            className="pointer-events-none absolute right-[4%] top-[14%] h-[42%] w-[52%] max-w-2xl"
          >
            <Image
              src={assetPath('/picsel/ender-dragon-boss.jpg')}
              alt=""
              fill
              sizes="(max-width: 768px) 60vw, 700px"
              className="object-contain mix-blend-screen"
            />
          </motion.div>
        </>
      )}

      {/* Top Header */}
      <header className="relative z-20 flex h-14 shrink-0 items-center justify-between border-b border-white/10 bg-black/50 px-4 sm:px-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
          PICSEL 2026 · A VESIT-MCA × SPICE adventure
        </span>
        <div className="flex items-center gap-2">
          {step === 'title' && (
            <button
              type="button"
              onClick={() => {
                sound.playClick()
                setStep('spice')
              }}
              className="inline-flex items-center gap-1.5 rounded border border-white/20 bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/75 transition hover:border-white/50 hover:text-white"
            >
              <RotateCcw aria-hidden="true" className="size-3" />
              Replay
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              if (step !== 'title') setStep('title')
              else onComplete()
            }}
            className="inline-flex items-center gap-2 rounded border border-white/20 bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/80 transition hover:border-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffdd59]"
          >
            {step === 'title' ? 'Enter Hub' : 'Skip to Title'}
            <FastForward aria-hidden="true" className="size-3" />
          </button>
        </div>
      </header>

      {/* Center Stage */}
      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 py-8 text-center sm:px-8">
        <AnimatePresence mode="wait">
          {/* 1. SPICE logo swirls on load for 1 sec */}
          {step === 'spice' && (
            <motion.div
              key="spice-splash"
              initial={{ opacity: 0, scale: 0.35, rotate: -360 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.15, rotate: 90 }}
              transition={{ duration: reducedMotion ? 0.2 : 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-white p-3 shadow-[0_0_80px_rgba(180,224,110,0.45)]"
            >
              <Image
                src={assetPath('/picsel/spice-logo.png')}
                alt="SPICE — Students' Personality, Intellect and Creativity Enhancement"
                width={260}
                height={260}
                priority
                className="size-[min(55vw,260px)] object-contain"
              />
            </motion.div>
          )}

          {/* 2. Are you ready to explore new worlds? */}
          {step === 'ready' && (
            <motion.div
              key="ready-prompt"
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: reducedMotion ? 0.2 : 0.65 }}
              className="flex max-w-3xl flex-col items-center gap-5"
              aria-live="polite"
            >
              <span className="rounded-full border border-[#4dedf4]/35 bg-black/60 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#4dedf4]">
                VESIT-MCA × SPICE present
              </span>
              <p className="font-pixel text-base leading-relaxed text-[#ffdd59] mc-text-shadow sm:text-2xl">
                Are you ready to explore new worlds?
              </p>
            </motion.div>
          )}

          {/* 3. PICSEL Logo for this year (rendered via floating backdrop above) */}
          {step === 'logo' && (
            <motion.div
              key="logo-label"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="mt-[min(54vh,360px)] rounded-full border border-white/15 bg-black/70 px-5 py-2 backdrop-blur-md"
            >
              <span className="font-pixel text-[10px] uppercase tracking-[0.24em] text-[#ffdd59] sm:text-xs">
                PICSEL 2026 · Three Worlds. One Big Idea.
              </span>
            </motion.div>
          )}

          {/* 4 & 5. Logo fades to the back + Vision message */}
          {step === 'vision' && (
            <motion.div
              key="vision-message"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: reducedMotion ? 0.2 : 0.7 }}
              className="max-w-2xl rounded-2xl border border-[#ffdd59]/30 bg-black/75 px-6 py-7 shadow-2xl backdrop-blur-md sm:px-10"
              aria-live="polite"
            >
              <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.26em] text-[#a7e875]">
                The Hackathon Vision
              </span>
              <h2 className="font-pixel text-sm leading-relaxed text-white sm:text-xl">
                Turn curiosity into working reality.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-white/80 sm:text-sm sm:leading-7">
                For 24 hours at VESIT, builders leave passive slides behind—gathering real problems in the{' '}
                <span className="text-[#88e33e]">Overworld</span>, stress-testing resilient systems in the{' '}
                <span className="text-[#ff773d]">Nether</span>, and crafting uncharted frontiers in{' '}
                <span className="text-[#d670ff]">The End</span>.
              </p>
            </motion.div>
          )}

          {/* 10 & 11. Steve moves between worlds -> gets stopped in The End */}
          {(step === 'steve-leap' || step === 'steve-end') && (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20, filter: 'blur(7px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(5px)' }}
              transition={{ duration: reducedMotion ? 0.2 : 0.6 }}
              className="mt-[min(36vh,250px)] max-w-2xl rounded-xl border border-white/15 bg-black/70 px-5 py-5 shadow-2xl backdrop-blur-md sm:px-8"
              aria-live="polite"
            >
              <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.24em] text-[#ffdd59]">
                {step === 'steve-leap' ? 'Overworld → Nether' : 'The End · Final Checkpoint'}
              </span>
              <h2 className="font-pixel text-sm leading-relaxed text-white sm:text-xl">
                {step === 'steve-leap' ? 'Steve leaps between worlds.' : 'Stopped inside The End.'}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-white/80 sm:text-sm">
                {step === 'steve-leap'
                  ? 'Every portal unlocks a tougher challenge. Gather your party and carry your idea across.'
                  : 'The Ender Dragon guards the final frontier. Now it is your turn to step in and build.'}
              </p>
            </motion.div>
          )}

          {/* 6. Title Card (Minecraft panorama bg + Play button + Explore Worlds button) */}
          {step === 'title' && (
            <motion.div
              key="title-card"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.2 : 0.65, ease: 'easeOut' }}
              className="flex max-w-4xl flex-col items-center gap-5 rounded-2xl border border-white/20 bg-black/60 px-5 py-7 shadow-2xl backdrop-blur-md sm:px-12 sm:py-10"
            >
              <span className="rounded-full border border-[#77c73a]/45 bg-[#77c73a]/15 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#b4ee85]">
                First week of November 2026 · VESIT, Mumbai
              </span>
              <Picsel3DLogo />
              <p className="max-w-xl text-xs leading-6 text-white/85 sm:text-base">
                A 24-hour student hackathon where practical problems, bold engineering, and future-facing ideas meet.
              </p>
              <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <button
                  type="button"
                  onClick={handlePlay}
                  className="mc-btn-wood inline-flex items-center justify-center gap-2 rounded px-8 py-3.5 font-pixel text-xs uppercase tracking-wider cursor-pointer"
                >
                  <Play aria-hidden="true" className="size-4 text-[#ffdd59]" />
                  Play
                </button>
                <button
                  type="button"
                  onClick={handleExplore}
                  className="mc-btn-stone inline-flex items-center justify-center gap-2 rounded px-7 py-3.5 font-pixel text-xs uppercase tracking-wider cursor-pointer"
                >
                  Explore worlds
                  <ArrowRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
