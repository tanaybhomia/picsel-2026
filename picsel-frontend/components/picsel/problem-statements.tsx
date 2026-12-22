'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, ChevronRight, Code2, Sparkles, X } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { WorldData, WORLDS } from '@/lib/site'
import { sound } from '@/lib/sound'
import { EndBlockIcon, GrassBlockIcon, NetherBlockIcon } from './brand'

interface ProblemStatementsProps {
  initialWorld?: 'overworld' | 'nether' | 'the-end'
  onSelectTrack?: (trackTitle: string) => void
  onWorldChange?: (world: 'overworld' | 'nether' | 'the-end') => void
}

export function ProblemStatements({
  initialWorld = 'overworld',
  onSelectTrack,
  onWorldChange,
}: ProblemStatementsProps) {
  const [selectedWorld, setSelectedWorld] = useState<'overworld' | 'nether' | 'the-end'>(initialWorld)
  const [activeDossier, setActiveDossier] = useState<WorldData['tracks'][0] | null>(null)

  useEffect(() => {
    setSelectedWorld(initialWorld)
  }, [initialWorld])

  useEffect(() => {
    if (!activeDossier) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveDossier(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeDossier])

  const currentWorldData = WORLDS[selectedWorld]

  const handleWorldTab = (w: 'overworld' | 'nether' | 'the-end') => {
    sound.playClick()
    setSelectedWorld(w)
    onWorldChange?.(w)
  }

  const handleOpenDossier = (track: WorldData['tracks'][0]) => {
    sound.playClick()
    setActiveDossier(track)
  }

  return (
    <section
      id="worlds"
      className="relative flex-1 flex flex-col justify-center pt-[84px] pb-8 sm:pt-[88px] sm:pb-9 bg-[#1a2333] border-t border-white/15 overflow-hidden"
    >
      {/* Background Subtle Grid overlay */}
      <div className="absolute inset-0 mc-bedrock-pattern opacity-35 pointer-events-none" />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded bg-[#233047]/90 border border-white/20 mb-2">
            <Sparkles className="size-3.5 text-[#ffdd59]" />
            <span className="font-pixel text-[11px] text-[#ffdd59] tracking-widest uppercase">
              SECTOR 02 · DIMENSIONAL TRACKS
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            PROBLEM STATEMENTS
          </h2>
          <p className="mt-2 text-white/85 font-sans text-sm sm:text-base leading-relaxed">
            Choose your proving ground. Build practical utilities in the Overworld, withstand the heat of the Nether,
            or pierce the veil of the unknown in The End.
          </p>
        </div>

        {/* 3 Dimension Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-5">
          {/* Overworld Tab */}
          <button
            type="button"
            onClick={() => handleWorldTab('overworld')}
            className={`flex items-center gap-2.5 px-5 py-2 rounded-md font-pixel text-xs tracking-wider transition-all cursor-pointer ${
              selectedWorld === 'overworld'
                ? 'mc-btn-wood border-2 border-[#77c73a]'
                : 'bg-[#212c40] text-white/80 hover:bg-[#27354e] hover:text-white border border-white/15'
            }`}
          >
            <GrassBlockIcon className="size-4" />
            <span>WORLD 1 · OVERWORLD</span>
          </button>

          {/* Nether Tab */}
          <button
            type="button"
            onClick={() => handleWorldTab('nether')}
            className={`flex items-center gap-2.5 px-5 py-2 rounded-md font-pixel text-xs tracking-wider transition-all cursor-pointer ${
              selectedWorld === 'nether'
                ? 'mc-btn-wood border-2 border-[#ff5722]'
                : 'bg-[#212c40] text-white/80 hover:bg-[#27354e] hover:text-white border border-white/15'
            }`}
          >
            <NetherBlockIcon className="size-4" />
            <span>WORLD 2 · NETHER</span>
          </button>

          {/* The End Tab */}
          <button
            type="button"
            onClick={() => handleWorldTab('the-end')}
            className={`flex items-center gap-2.5 px-5 py-2 rounded-md font-pixel text-xs tracking-wider transition-all cursor-pointer ${
              selectedWorld === 'the-end'
                ? 'mc-btn-wood border-2 border-[#c084fc]'
                : 'bg-[#212c40] text-white/80 hover:bg-[#27354e] hover:text-white border border-white/15'
            }`}
          >
            <EndBlockIcon className="size-4" />
            <span>WORLD 3 · THE END</span>
          </button>
        </div>

        {/* Dimension Hero Card Banner (fixed desktop height + generous top/bottom padding) */}
        <div className="relative mb-5 rounded-xl overflow-hidden border-2 border-[#101622] mc-panel px-5 py-6 sm:px-7 sm:py-6 lg:h-[224px] flex items-center shadow-2xl">
          <div className="grid w-full lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column: World Overview */}
            <div className="lg:col-span-8 flex flex-col justify-center gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="px-3 py-1 rounded text-[11px] font-pixel tracking-wider"
                  style={{
                    backgroundColor: `${currentWorldData.themeColor}25`,
                    color: currentWorldData.accentColor,
                    border: `1px solid ${currentWorldData.themeColor}`,
                  }}
                >
                  {currentWorldData.badge}
                </span>
                <span className="font-pixel text-[11px] text-white/75">
                  {currentWorldData.subtitle}
                </span>
              </div>

              <h3 className="font-pixel text-xl sm:text-2xl text-white mc-text-shadow leading-tight">
                {currentWorldData.name}
              </h3>

              <p className="text-white/85 font-sans text-sm sm:text-[15px] leading-snug max-w-2xl lg:h-[3.9rem]">
                {currentWorldData.description}
              </p>

              {/* Character Speech Quote */}
              <div className="flex items-center gap-3 px-3.5 h-9 bg-[#161e2e]/85 rounded-lg border border-white/15 w-fit max-w-full">
                <span className="text-base shrink-0">
                  {selectedWorld === 'overworld' ? '🌾' : selectedWorld === 'nether' ? '🔥' : '🌌'}
                </span>
                <span className="text-xs sm:text-[13px] text-[#ffdd59] font-medium font-sans italic truncate">
                  &ldquo;{currentWorldData.characterSpeech}&rdquo;
                </span>
              </div>
            </div>

            {/* Right Column: World Snapshot Preview */}
            <div className="lg:col-span-4 relative h-40 sm:h-[172px] rounded-lg overflow-hidden border border-white/20 shadow-lg">
              <Image
                src={currentWorldData.image}
                alt={currentWorldData.name}
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-3.5">
                <span className="font-pixel text-[11px] text-white/95 leading-snug">
                  {currentWorldData.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Problem Statement Track Cards Grid (fixed desktop card height across all 3 worlds) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {currentWorldData.tracks.map((track) => {
            const difficultyBadge =
              track.difficulty === 'Normal'
                ? 'bg-[#5da433]/20 text-[#77c73a] border-[#5da433]'
                : track.difficulty === 'Hard'
                ? 'bg-[#ffaa00]/20 text-[#ffaa00] border-[#ffaa00]'
                : 'bg-[#ff4757]/20 text-[#ff4757] border-[#ff4757]'

            return (
              <div
                key={track.code}
                className="group relative rounded-xl mc-panel px-5 py-5 sm:px-6 sm:py-5 flex flex-col justify-between lg:h-[340px] transition-colors hover:border-white/40 shadow-xl"
              >
                <div>
                  {/* Top Bar: Code & Difficulty */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-pixel text-[11px] text-[#ffdd59] tracking-wider px-2.5 py-0.5 rounded bg-[#161e2e]/85 border border-white/15">
                      {track.code}
                    </span>
                    <span className={`font-pixel text-[10px] tracking-wider px-2 py-0.5 rounded border ${difficultyBadge}`}>
                      {track.difficulty.toUpperCase()}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <p className="text-[11px] font-sans font-semibold tracking-wider uppercase text-white/60 mb-1 truncate">
                    {track.category}
                  </p>
                  <h4 className="font-pixel text-[13px] sm:text-sm text-white tracking-wide leading-snug mb-2 lg:h-[2.6rem] line-clamp-2">
                    {track.title}
                  </h4>

                  {/* Summary */}
                  <p className="text-white/85 font-sans text-xs sm:text-[13px] leading-snug mb-2 lg:h-[2.4rem] line-clamp-2">
                    {track.summary}
                  </p>

                  {/* Scope Bullets (fixed 4-line reservation so 1-line & 2-line bullets align equally) */}
                  <ul className="space-y-1.5 mb-1.5 lg:h-[4.75rem] overflow-hidden">
                    {track.bullets.slice(0, 2).map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-white/85 font-sans leading-snug">
                        <span className="text-[#77c73a] font-pixel text-[10px] mt-0.5 shrink-0">✔</span>
                        <span className="line-clamp-2">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  {/* Tech Stack Pills (fixed 2-row reservation) */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10 mb-2.5 lg:h-[3.1rem] content-start">
                    {track.techFocus.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#161e2e]/85 text-white/80 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action CTA */}
                  <button
                    type="button"
                    onClick={() => handleOpenDossier(track)}
                    className="w-full mc-btn-stone py-2 px-4 rounded font-pixel text-[11px] tracking-wider flex items-center justify-center gap-2 group-hover:mc-btn-wood cursor-pointer"
                  >
                    <span>READ FULL STATEMENT</span>
                    <ChevronRight className="size-3.5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Mission Dossier Modal Drawer */}
      <AnimatePresence>
        {activeDossier && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActiveDossier(null)
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="mission-dossier-title"
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border-2 border-white/25 bg-[#222831] p-6 shadow-2xl sm:p-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => {
                  sound.playClick()
                  setActiveDossier(null)
                }}
                className="absolute top-4 right-4 p-2 rounded bg-black/60 text-white/60 hover:text-white border border-white/20"
              >
                <X className="size-5" />
                <span className="sr-only">Close dossier</span>
              </button>

              {/* Dossier Header */}
              <div className="flex items-center gap-2 mb-2">
                <span className="font-pixel text-xs text-[#ffdd59] bg-black/70 px-2.5 py-1 rounded border border-white/20">
                  {activeDossier.code}
                </span>
                <span className="font-pixel text-xs uppercase text-white/60">
                  FULL PROBLEM STATEMENT · {activeDossier.category}
                </span>
              </div>

              <h3 id="mission-dossier-title" className="mb-4 font-pixel text-lg text-white mc-text-shadow sm:text-2xl">
                {activeDossier.title}
              </h3>

              <p className="text-white/80 font-sans text-sm sm:text-base leading-relaxed mb-6">
                {activeDossier.summary}
              </p>

              {/* Detailed Directives */}
              <div className="mb-6">
                <h4 className="font-pixel text-xs text-[#77c73a] uppercase tracking-wider mb-3">
                  MISSION DIRECTIVES & KEY BENCHMARKS
                </h4>
                <ul className="space-y-2.5">
                  {activeDossier.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90 font-sans">
                      <CheckCircle2 className="size-4 text-[#77c73a] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Armory (Tech Stack) */}
              <div className="mb-8">
                <h4 className="font-pixel text-xs text-[#ffaa00] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Code2 className="size-4" />
                  <span>RECOMMENDED ARMORY & TECH STACK</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeDossier.techFocus.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded bg-[#10131a] text-white font-mono text-xs border border-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick()
                    setActiveDossier(null)
                  }}
                  className="w-full sm:w-auto mc-btn-stone py-2.5 px-5 rounded font-pixel text-xs tracking-wider"
                >
                  CLOSE DOSSIER
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.playXpOrb()
                    onSelectTrack?.(activeDossier.title)
                    setActiveDossier(null)
                  }}
                  className="w-full sm:w-auto mc-btn-wood py-2.5 px-6 rounded font-pixel text-xs tracking-wider flex items-center justify-center gap-2"
                >
                  <span>ACCEPT QUEST</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
