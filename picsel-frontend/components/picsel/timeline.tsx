'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Hammer,
  Moon,
  Sparkles,
  Trophy,
} from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { assetPath, TIMELINE_STAGES } from '@/lib/site'
import { sound } from '@/lib/sound'
import { EndBlockIcon, GrassBlockIcon, NetherBlockIcon } from './brand'

const STAGE_ICONS = [Compass, Hammer, Flame, Moon, Sparkles, Trophy]

const WORLD_THEME: Record<
  string,
  { accent: string; border: string; bgTint: string; image: string }
> = {
  Overworld: {
    accent: '#88e33e',
    border: 'border-[#5da433]/65',
    bgTint: 'rgba(93, 164, 51, 0.2)',
    image: assetPath('/picsel/clean-overworld.jpg'),
  },
  Nether: {
    accent: '#ff773d',
    border: 'border-[#e64326]/65',
    bgTint: 'rgba(230, 67, 38, 0.22)',
    image: assetPath('/picsel/clean-nether.jpg'),
  },
  'The End': {
    accent: '#d670ff',
    border: 'border-[#9c38cf]/65',
    bgTint: 'rgba(156, 56, 207, 0.22)',
    image: assetPath('/picsel/clean-the-end.jpg'),
  },
}

function WorldBlockBadge({ world }: { world: string }) {
  if (world === 'Overworld') return <GrassBlockIcon className="size-4 shrink-0" />
  if (world === 'Nether') return <NetherBlockIcon className="size-4 shrink-0" />
  return <EndBlockIcon className="size-4 shrink-0" />
}

export function Timeline() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const stage = TIMELINE_STAGES[selectedIndex]
  const theme = WORLD_THEME[stage.world] ?? WORLD_THEME.Overworld
  const StageIcon = STAGE_ICONS[selectedIndex] ?? Compass
  const progressPercent = (selectedIndex / (TIMELINE_STAGES.length - 1)) * 100

  const selectPhase = (index: number) => {
    const clamped = Math.max(0, Math.min(TIMELINE_STAGES.length - 1, index))
    if (clamped === TIMELINE_STAGES.length - 1) {
      sound.playLevelUp()
    } else {
      sound.playClick()
    }
    setSelectedIndex(clamped)
  }

  return (
    <section
      id="timeline"
      className="relative flex flex-1 flex-col justify-start overflow-hidden border-t border-white/15 bg-[#182234] pt-[132px] pb-6 sm:pt-[148px] sm:pb-8"
    >
      <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-35" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Consistent Section Header matching Problem Statements, Sponsors & Prizes */}
        <header className="mx-auto mb-5 sm:mb-6 max-w-3xl text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded border border-white/20 bg-[#233047]/90 px-3.5 py-1">
            <CalendarDays className="size-3.5 text-[#ffdd59]" />
            <span className="font-pixel text-[11px] uppercase tracking-widest text-[#ffdd59]">
              SECTOR 05 · 24-HOUR EXPEDITION
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            QUEST TIMELINE
          </h2>
          <p className="mt-2 font-sans text-sm sm:text-base leading-relaxed text-white/85">
            Track the 24-hour hackathon progression across the Overworld, Nether, and The End.
          </p>
        </header>

        {/* Horizontal Minecraft Advancement Rail (6 Stages) */}
        <div className="mb-5 w-full max-w-5xl sm:mb-6">
          <div className="relative px-2 py-2">
            {/* Background & Active Progress Connectors on Desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[8.333%] right-[8.333%] top-7 hidden h-1.5 rounded-full bg-black/55 border border-white/10 md:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[8.333%] top-7 hidden h-1.5 rounded-full bg-gradient-to-r from-[#88e33e] via-[#ff773d] to-[#d670ff] transition-all duration-300 md:block"
              style={{ width: `${progressPercent * 0.83333}%` }}
            />

            <div className="relative grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3">
              {TIMELINE_STAGES.map((item, idx) => {
                const Icon = STAGE_ICONS[idx] ?? Compass
                const itemTheme = WORLD_THEME[item.world] ?? WORLD_THEME.Overworld
                const isSelected = idx === selectedIndex
                const isCompleted = idx <= selectedIndex

                return (
                  <button
                    key={item.phase}
                    type="button"
                    onClick={() => selectPhase(idx)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col items-center rounded-xl border p-2.5 text-center transition-colors ${
                      isSelected
                        ? `${itemTheme.border} bg-[#1b273b] shadow-[0_0_22px_rgba(255,221,89,0.16)]`
                        : 'border-white/10 bg-[#121a28]/80 hover:border-white/30 hover:bg-[#192336]'
                    }`}
                  >
                    <span
                      className="relative z-10 mb-2 grid size-10 place-items-center rounded-lg border-2 transition-colors"
                      style={{
                        borderColor: isSelected
                          ? itemTheme.accent
                          : isCompleted
                            ? `${itemTheme.accent}99`
                            : 'rgba(255,255,255,0.2)',
                        backgroundColor: isSelected ? itemTheme.bgTint : '#0f1623',
                        color: isCompleted ? itemTheme.accent : 'rgba(255,255,255,0.6)',
                      }}
                    >
                      <Icon className="size-4.5" />
                    </span>

                    <span
                      className="font-pixel text-[9px] tracking-wider"
                      style={{ color: isSelected ? itemTheme.accent : 'rgba(255,255,255,0.55)' }}
                    >
                      PHASE {item.phase}
                    </span>
                    <span className="mt-1 line-clamp-1 font-sans text-xs font-semibold text-white">
                      {item.tag}
                    </span>
                    <span className="mt-0.5 hidden font-mono text-[10px] text-white/60 lg:block">
                      {item.day}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Focused Milestone Inspection Card (Fixed Symmetrical Height) */}
        <div
          className={`w-full max-w-5xl rounded-xl mc-panel overflow-hidden border-2 shadow-2xl transition-colors ${theme.border}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.phase}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid items-stretch lg:grid-cols-12"
            >
              {/* Left: Realm Backdrop Scene */}
              <div className="relative h-48 overflow-hidden border-b-2 border-black lg:col-span-5 lg:h-[300px] lg:border-b-0 lg:border-r-2">
                <Image
                  src={theme.image}
                  alt={`${stage.world} dimension backdrop`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d131f]/95 via-[#0d131f]/35 to-transparent" />

                {/* Floating Stage World Pill */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded border border-white/25 bg-black/75 px-3 py-1 backdrop-blur-sm">
                  <WorldBlockBadge world={stage.world} />
                  <span
                    className="font-pixel text-[10px] uppercase tracking-wider"
                    style={{ color: theme.accent }}
                  >
                    {stage.world}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="rounded border border-white/20 bg-black/75 px-3 py-1 font-mono text-xs text-white/90">
                    {stage.day}
                  </span>
                  <span className="font-pixel text-[10px] text-[#ffdd59]">
                    {selectedIndex + 1} / {TIMELINE_STAGES.length}
                  </span>
                </div>
              </div>

              {/* Right: Quest Log Details */}
              <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded border border-white/15 bg-[#161e2e] px-2.5 py-1 font-pixel text-[10px] tracking-wider text-[#ffdd59]">
                      <StageIcon className="size-3.5" style={{ color: theme.accent }} />
                      PHASE {stage.phase} · {stage.tag.toUpperCase()}
                    </span>
                    <span className="font-mono text-xs text-white/65">{stage.day}</span>
                  </div>

                  <h3 className="font-pixel text-lg sm:text-2xl leading-snug text-white mc-text-shadow">
                    {stage.name}
                  </h3>

                  <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-white/85">
                    {stage.desc}
                  </p>
                </div>

                {/* Prev / Next Milestone Controls */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                  <div className="flex items-center gap-1.5">
                    {TIMELINE_STAGES.map((dot, idx) => (
                      <button
                        key={dot.phase}
                        type="button"
                        onClick={() => selectPhase(idx)}
                        aria-label={`Jump to Phase ${dot.phase}: ${dot.name}`}
                        className={`h-2.5 rounded-sm transition-all ${
                          idx === selectedIndex ? 'w-7 bg-[#ffdd59]' : 'w-2.5 bg-white/25 hover:bg-white/50'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => selectPhase(selectedIndex - 1)}
                      disabled={selectedIndex === 0}
                      className="mc-btn-stone inline-flex items-center gap-1 rounded px-3.5 py-2 font-pixel text-[10px] tracking-wider disabled:opacity-45"
                    >
                      <ChevronLeft className="size-3.5" />
                      <span>PREV</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => selectPhase(selectedIndex + 1)}
                      disabled={selectedIndex === TIMELINE_STAGES.length - 1}
                      className="mc-btn-wood inline-flex items-center gap-1 rounded px-3.5 py-2 font-pixel text-[10px] tracking-wider disabled:opacity-45"
                    >
                      <span>NEXT</span>
                      <ChevronRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
