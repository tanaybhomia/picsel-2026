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
    <section id="worlds" className="relative py-24 sm:py-32 bg-[#0d0f14] border-t-2 border-black overflow-hidden">
      {/* Background Subtle Dirt/Grid overlay */}
      <div className="absolute inset-0 mc-bedrock-pattern opacity-30 pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/60 border border-white/20 mb-4">
            <Sparkles className="size-3.5 text-[#ffdd59]" />
            <span className="font-pixel text-[10px] text-[#ffdd59] tracking-widest uppercase">
              SECTOR 02 · DIMENSIONAL TRACKS
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            PROBLEM STATEMENTS
          </h2>
          <p className="mt-4 text-white/70 font-sans text-sm sm:text-base leading-relaxed">
            Choose your proving ground. Build practical utilities in the Overworld, withstand the heat of the Nether,
            or pierce the veil of the unknown in The End.
          </p>
        </div>

        {/* 3 Dimension Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12">
          {/* Overworld Tab */}
          <button
            type="button"
            onClick={() => handleWorldTab('overworld')}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-md font-pixel text-xs tracking-wider transition-all cursor-pointer ${
              selectedWorld === 'overworld'
                ? 'mc-btn-wood scale-105 border-2 border-[#77c73a]'
                : 'bg-[#151922] text-white/70 hover:text-white border border-white/10'
            }`}
          >
            <GrassBlockIcon className="size-4" />
            <span>WORLD 1 · OVERWORLD</span>
          </button>

          {/* Nether Tab */}
          <button
            type="button"
            onClick={() => handleWorldTab('nether')}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-md font-pixel text-xs tracking-wider transition-all cursor-pointer ${
              selectedWorld === 'nether'
                ? 'mc-btn-wood scale-105 border-2 border-[#ff5722]'
                : 'bg-[#151922] text-white/70 hover:text-white border border-white/10'
            }`}
          >
            <NetherBlockIcon className="size-4" />
            <span>WORLD 2 · NETHER</span>
          </button>

          {/* The End Tab */}
          <button
            type="button"
            onClick={() => handleWorldTab('the-end')}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-md font-pixel text-xs tracking-wider transition-all cursor-pointer ${
              selectedWorld === 'the-end'
                ? 'mc-btn-wood scale-105 border-2 border-[#c084fc]'
                : 'bg-[#151922] text-white/70 hover:text-white border border-white/10'
            }`}
          >
            <EndBlockIcon className="size-4" />
            <span>WORLD 3 · THE END</span>
          </button>
        </div>

        {/* Dimension Hero Card Banner */}
        <div className="relative mb-12 rounded-xl overflow-hidden border-2 border-black mc-panel p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: World Overview */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex items-center gap-3">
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
                <span className="font-pixel text-[11px] text-white/60">
                  {currentWorldData.subtitle}
                </span>
              </div>

              <h3 className="font-pixel text-2xl sm:text-3xl text-white mc-text-shadow">
                {currentWorldData.name}
              </h3>

              <p className="text-white/80 font-sans text-sm sm:text-base leading-relaxed max-w-2xl">
                {currentWorldData.description}
              </p>

              {/* Character Speech Quote */}
              <div className="mt-2 flex items-center gap-3 p-3 bg-black/60 rounded-lg border border-white/10 w-fit">
                <span className="text-xl">
                  {selectedWorld === 'overworld' ? '🌾' : selectedWorld === 'nether' ? '🔥' : '🌌'}
                </span>
                <span className="text-xs sm:text-sm text-[#ffdd59] font-medium font-sans italic">
                  &ldquo;{currentWorldData.characterSpeech}&rdquo;
                </span>
              </div>
            </div>

            {/* Right Column: World Snapshot Preview */}
            <div className="lg:col-span-4 relative h-48 sm:h-56 rounded-lg overflow-hidden border border-white/20 shadow-lg">
              <Image
                src={currentWorldData.image}
                alt={currentWorldData.name}
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <span className="font-pixel text-[11px] text-white/90">
                  {currentWorldData.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Problem Statement Track Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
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
                className="group relative rounded-xl mc-panel p-6 sm:p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-white/40 shadow-xl"
              >
                <div>
                  {/* Top Bar: Code & Difficulty */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-pixel text-xs text-[#ffdd59] tracking-wider px-2 py-0.5 rounded bg-black/50 border border-white/10">
                      {track.code}
                    </span>
                    <span className={`font-pixel text-[10px] tracking-wider px-2 py-0.5 rounded border ${difficultyBadge}`}>
                      {track.difficulty.toUpperCase()}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <p className="text-[11px] font-sans font-semibold tracking-wider uppercase text-white/50 mb-1">
                    {track.category}
                  </p>
                  <h4 className="font-pixel text-sm sm:text-base text-white tracking-wide leading-snug mb-3">
                    {track.title}
                  </h4>

                  {/* Summary */}
                  <p className="text-white/75 font-sans text-xs sm:text-sm leading-relaxed mb-4">
                    {track.summary}
                  </p>

                  {/* Scope Bullets */}
                  <ul className="space-y-2 mb-6">
                    {track.bullets.slice(0, 2).map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-white/80 font-sans">
                        <span className="text-[#77c73a] font-pixel text-[10px] mt-0.5">✔</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10 mb-5">
                    {track.techFocus.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-black/60 text-white/70 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action CTA */}
                  <button
                    type="button"
                    onClick={() => handleOpenDossier(track)}
                    className="w-full mc-btn-stone py-2.5 px-4 rounded font-pixel text-[11px] tracking-wider flex items-center justify-center gap-2 group-hover:mc-btn-wood cursor-pointer"
                  >
                    <span>READ FULL STATEMENT</span>
                    <ChevronRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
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
