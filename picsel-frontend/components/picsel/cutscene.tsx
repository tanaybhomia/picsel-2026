'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, FastForward, Play, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { sound } from '@/lib/sound'
import { Picsel3DLogo } from './brand'

interface CutsceneProps {
  onComplete: () => void
  onExploreWorlds?: () => void
}

const BACKGROUNDS = {
  opening: '/picsel/clean-hub-portals.jpg',
  overworld: '/picsel/clean-overworld.jpg',
  nether: '/picsel/clean-nether.jpg',
  end: '/picsel/clean-the-end.jpg',
}
const TITLE_CARD_BACKGROUNDS = [
  BACKGROUNDS.opening,
  BACKGROUNDS.overworld,
  BACKGROUNDS.nether,
  BACKGROUNDS.end,
]

const LEGACY_SCENES = [
  {
    title: 'The gateway awakens...',
    description: 'Steve reaches the ancient sanctuary. Three portals wait in the silence.',
    accent: '#ffdd59',
    eyebrow: 'Steve reaches the sanctuary',
  },
  {
    title: 'Three worlds ignite.',
    description: 'The Overworld. The Nether. The End. Each portal holds a challenge waiting to be built.',
    accent: '#4dedf4',
    eyebrow: 'The portals come alive',
  },
  {
    title: 'Steve steps through the gateway.',
    description: 'Beyond the portals, one idea can change everything. Gather your party and build what comes next.',
    accent: '#d670ff',
    eyebrow: 'The final passage',
  },
]

function Steve() {
  return (
    <svg viewBox="0 0 32 48" aria-hidden="true" className="size-full drop-shadow-[0_5px_12px_rgba(0,0,0,0.8)]">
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
  const [phase, setPhase] = useState<'spice' | 'legacy' | 'current'>('spice')
  const [legacyStep, setLegacyStep] = useState(0)
  const [step, setStep] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [titleBackgroundIndex, setTitleBackgroundIndex] = useState(0)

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
    if (phase === 'spice') {
      const timer = window.setTimeout(() => {
        sound.playPortalWarp()
        setPhase('legacy')
      }, reducedMotion ? 650 : 1000)
      return () => window.clearTimeout(timer)
    }

    if (phase === 'legacy') {
      const stages = reducedMotion
        ? [{ delay: 1200, step: 1 }, { delay: 2400, step: 2 }, { delay: 3600, step: 3 }]
        : [{ delay: 2600, step: 1 }, { delay: 5200, step: 2 }, { delay: 7800, step: 3 }]
      const timers = stages.map(({ delay, step: nextStep }) =>
        window.setTimeout(() => {
          if (nextStep < 3) sound.playPortalWarp()
          else sound.playLevelUp()
          setLegacyStep(nextStep)
        }, delay),
      )
      return () => timers.forEach(window.clearTimeout)
    }

    const stages = reducedMotion
      ? [{ delay: 1200, step: 1 }, { delay: 2400, step: 2 }, { delay: 3600, step: 3 }]
      : [{ delay: 2200, step: 1 }, { delay: 4800, step: 2 }, { delay: 7400, step: 3 }]
    const timers = stages.map(({ delay, step: nextStep }) =>
      window.setTimeout(() => {
        if (nextStep < 3) sound.playPortalWarp()
        else sound.playLevelUp()
        setStep(nextStep)
      }, delay),
    )
    return () => timers.forEach(window.clearTimeout)
  }, [phase, reducedMotion])

  useEffect(() => {
    if (phase !== 'current' || step !== 3 || reducedMotion) return
    const interval = window.setInterval(() => {
      setTitleBackgroundIndex((index) => (index + 1) % TITLE_CARD_BACKGROUNDS.length)
    }, 6500)
    return () => window.clearInterval(interval)
  }, [phase, reducedMotion, step])

  const handlePlay = () => {
    sound.playClick()
    onComplete()
  }

  const handleEnterCurrentIntro = () => {
    sound.playClick()
    setStep(0)
    setPhase('current')
  }

  const handleExplore = () => {
    sound.playClick()
    onExploreWorlds?.()
    onComplete()
  }

  const background = phase === 'legacy'
    ? BACKGROUNDS.opening
    : step === 3
      ? TITLE_CARD_BACKGROUNDS[titleBackgroundIndex]
      : step === 1
        ? BACKGROUNDS.nether
        : step === 2
          ? BACKGROUNDS.end
          : BACKGROUNDS.opening
  const legacyScene = LEGACY_SCENES[Math.min(legacyStep, LEGACY_SCENES.length - 1)]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65 }}
      role="dialog"
      aria-modal="true"
      aria-label="PICSEL cinematic introduction"
      className="fixed inset-0 z-[200] flex flex-col overflow-hidden bg-black text-white"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={background}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{
            opacity: phase === 'current' && step === 3 ? 0.25 : 1,
            scale: phase === 'legacy'
              ? legacyStep === 0 ? 1.04 : legacyStep === 1 ? 1.12 : legacyStep === 2 ? 1.48 : 1.58
              : reducedMotion ? 1 : 1.015,
            filter: phase === 'legacy'
              ? legacyStep === 0 ? 'brightness(0.4)' : legacyStep === 3 ? 'brightness(0.6)' : 'brightness(0.95)'
              : undefined,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : phase === 'legacy' && legacyStep === 2 ? 2.8 : 1.2, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <Image
            src={background}
            alt=""
            fill
            priority
            sizes="100vw"
            className={phase === 'legacy' ? 'object-contain' : 'object-cover'}
            style={{ transformOrigin: '50% 57%' }}
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.22)_42%,rgba(0,0,0,0.88)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_10%,rgba(0,0,0,0.48)_100%)]" />

      {phase === 'legacy' && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: legacyStep === 1 ? 0.75 : legacyStep === 2 ? 0.42 : 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 1.2 }}
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'radial-gradient(ellipse at 25% 55%, rgba(77,237,244,0.24), transparent 22%), radial-gradient(ellipse at 50% 55%, rgba(255,87,34,0.22), transparent 22%), radial-gradient(ellipse at 75% 55%, rgba(156,56,207,0.28), transparent 24%)',
          }}
        />
      )}

      {phase === 'legacy' && legacyStep === 2 && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.65, rotate: -45 }}
          animate={{ opacity: 0.68, scale: 1.18, rotate: 45 }}
          transition={{ duration: reducedMotion ? 0.2 : 1.6, ease: 'easeOut' }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-[1] size-[min(90vw,90vh)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d670ff]/70 shadow-[0_0_60px_rgba(156,56,207,0.4),inset_0_0_60px_rgba(77,237,244,0.16)]"
        />
      )}

      {phase === 'legacy' && legacyStep === 1 && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-12vw', y: 0 }}
          animate={{ x: ['12vw', '44vw', '70vw'], y: [0, -38, 0, -26, 0] }}
          transition={{ duration: reducedMotion ? 0.3 : 2.4, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-[25%] left-0 z-10 size-12 sm:size-16"
        >
          <Steve />
        </motion.div>
      )}

      {phase === 'legacy' && legacyStep === 2 && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ x: '70vw', y: 0 }}
            animate={{ x: '70vw', y: 0 }}
            className="pointer-events-none absolute bottom-[25%] left-0 z-10 size-12 sm:size-16"
          >
            <Steve />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 0.78, x: 0, scale: 1 }}
            transition={{ duration: reducedMotion ? 0.2 : 1.1 }}
            className="pointer-events-none absolute right-[3%] top-[14%] h-[42%] w-[50%] max-w-2xl"
          >
            <Image
              src="/picsel/ender-dragon-boss.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 60vw, 700px"
              className="object-contain mix-blend-screen"
            />
          </motion.div>
        </>
      )}

      <header className="relative z-20 flex h-14 shrink-0 items-center justify-between border-b border-white/10 bg-black/45 px-4 sm:px-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
          {phase === 'legacy' ? 'PICSEL 2026 · Cinematic prologue' : 'PICSEL 2026 · A VESIT-MCA × SPICE adventure'}
        </span>
        <button
          type="button"
          onClick={() => {
            sound.playClick()
            if (phase === 'legacy') handleEnterCurrentIntro()
            else if (phase === 'spice') {
              setStep(0)
              setPhase('current')
            } else onComplete()
          }}
          className="inline-flex items-center gap-2 rounded border border-white/20 bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/80 transition hover:border-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffdd59]"
        >
          {phase === 'current' ? 'Skip intro' : 'Skip to PICSEL intro'}
          <FastForward aria-hidden="true" className="size-3" />
        </button>
      </header>

      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 py-8 text-center sm:px-8">
        <AnimatePresence mode="wait">
          {phase === 'spice' && (
            <motion.div
              key="spice-splash"
              initial={{ opacity: 0, scale: 0.75, rotate: -35 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.12, rotate: 35 }}
              transition={{ duration: reducedMotion ? 0.2 : 1, ease: 'easeOut' }}
              className="rounded-2xl bg-white p-3 shadow-[0_0_80px_rgba(180,224,110,0.42)]"
            >
              <Image
                src="/picsel/spice-logo.png"
                alt="SPICE — Students' Personality, Intellect and Creativity Enhancement"
                width={280}
                height={280}
                priority
                className="size-[min(58vw,280px)] object-contain"
              />
            </motion.div>
          )}

          {phase === 'legacy' && legacyStep < 3 && (
            <motion.div
              key={`legacy-scene-${legacyStep}`}
              initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -14, filter: 'blur(5px)' }}
              transition={{ duration: reducedMotion ? 0.2 : 0.7, ease: 'easeOut' }}
              className="mt-[min(42vh,320px)] max-w-2xl rounded-xl border border-white/15 bg-black/65 px-5 py-4 shadow-2xl backdrop-blur-md sm:px-8 sm:py-6"
              aria-live="polite"
            >
              <span className="mb-3 block font-mono text-[9px] uppercase tracking-[0.24em] sm:text-[10px]" style={{ color: legacyScene.accent }}>
                {legacyScene.eyebrow}
              </span>
              <h1 className="font-pixel text-sm leading-relaxed sm:text-lg md:text-2xl" style={{ color: legacyScene.accent }}>
                {legacyScene.title}
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-white/80 sm:text-sm sm:leading-7">
                {legacyScene.description}
              </p>
            </motion.div>
          )}

          {phase === 'legacy' && legacyStep === 3 && (
            <motion.div
              key="legacy-picsel-reveal"
              initial={{ opacity: 0, scale: 0.78, y: 24, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: reducedMotion ? 0.2 : 1.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-h-full w-full max-w-3xl flex-col items-center justify-center py-1"
            >
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative mb-3 aspect-[4/3] w-[min(72vw,570px)] overflow-hidden rounded-xl border border-[#ffdd59]/55 bg-white shadow-[0_0_70px_rgba(255,221,89,0.22)] sm:mb-5 sm:rounded-2xl"
              >
                <Image
                  src="/picsel/picsel-floating-island.jpg"
                  alt="PICSEL floating island logo — Three Worlds. One Big Idea."
                  fill
                  priority
                  sizes="(max-width: 640px) 72vw, 570px"
                  className="object-contain"
                />
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reducedMotion ? 0 : 0.35 }}
                className="mb-3 max-w-lg text-xs leading-6 text-white/80 sm:mb-5 sm:text-sm"
              >
                A 24-hour VESIT-MCA &amp; SPICE hackathon. Your story starts now.
              </motion.p>
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reducedMotion ? 0 : 0.55 }}
                onClick={handleEnterCurrentIntro}
                className="mc-btn-wood inline-flex items-center gap-2 rounded-lg px-6 py-3 font-pixel text-[10px] uppercase tracking-widest shadow-2xl transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:px-8 sm:py-3.5 sm:text-xs"
              >
                <Sparkles aria-hidden="true" className="size-4 text-[#ffdd59]" />
                Enter the realm
              </motion.button>
            </motion.div>
          )}

          {phase === 'current' && step === 0 && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: reducedMotion ? 0.2 : 0.7 }}
              className="flex max-w-3xl flex-col items-center gap-6"
              aria-live="polite"
            >
              <p className="font-pixel text-sm leading-relaxed text-[#ffdd59] sm:text-xl">
                Are you ready to explore new worlds?
              </p>
              <Picsel3DLogo />
            </motion.div>
          )}

          {phase === 'current' && (step === 1 || step === 2) && (
            <motion.div
              key={`story-${step}`}
              initial={{ opacity: 0, y: 20, filter: 'blur(7px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(5px)' }}
              transition={{ duration: reducedMotion ? 0.2 : 0.65 }}
              className="mt-[min(38vh,260px)] max-w-2xl rounded-xl border border-white/15 bg-black/65 px-5 py-5 shadow-2xl backdrop-blur-md sm:px-8"
              aria-live="polite"
            >
              <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.24em] text-[#ffdd59]">
                {step === 1 ? 'Overworld → Nether' : 'The End · Final checkpoint'}
              </span>
              <h1 className="font-pixel text-base leading-relaxed text-white sm:text-xl">
                {step === 1 ? 'Steve leaps between worlds.' : 'The End stops him in his tracks.'}
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/80">
                {step === 1
                  ? 'From the Overworld to the Nether, every portal opens a new challenge. Follow the trail and bring your best idea.'
                  : 'One last world. One big challenge. Now it is your turn to help shape what comes next.'}
              </p>
            </motion.div>
          )}

          {phase === 'current' && step === 3 && (
            <motion.div
              key="title-card"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.2 : 0.7, ease: 'easeOut' }}
              className="flex max-w-4xl flex-col items-center gap-6 rounded-2xl border border-white/20 bg-black/50 px-5 py-8 shadow-2xl backdrop-blur-md sm:px-12 sm:py-10"
            >
              <span className="rounded-full border border-[#77c73a]/40 bg-[#77c73a]/10 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#b4ee85]">
                First week of November 2026 · VESIT, Mumbai
              </span>
              <h1 className="font-pixel text-xl leading-relaxed text-white sm:text-3xl">
                Three worlds. <span className="text-[#ffdd59]">One big idea.</span>
              </h1>
              <Picsel3DLogo />
              <p className="max-w-xl text-sm leading-6 text-white/80 sm:text-base">
                A 24-hour student hackathon where practical problems, bold engineering, and future-facing ideas meet.
              </p>
              <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <button
                  type="button"
                  onClick={handlePlay}
                  className="mc-btn-wood inline-flex items-center justify-center gap-2 rounded px-7 py-3 font-pixel text-xs uppercase tracking-wider"
                >
                  <Play aria-hidden="true" className="size-4" />
                  Play
                </button>
                <button
                  type="button"
                  onClick={handleExplore}
                  className="mc-btn-stone inline-flex items-center justify-center gap-2 rounded px-7 py-3 font-pixel text-xs uppercase tracking-wider"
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
