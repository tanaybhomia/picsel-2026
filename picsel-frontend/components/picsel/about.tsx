'use client'

import { motion } from 'framer-motion'
import { Check, Flame, Hammer, RefreshCw, Sparkles, Terminal, Trophy, Users } from 'lucide-react'
import React, { useState } from 'react'
import { sound } from '@/lib/sound'

interface CraftingItem {
  id: string
  name: string
  icon: string
  desc: string
}

const INGREDIENTS: CraftingItem[] = [
  { id: 'coffee', name: 'Redstone Coffee', icon: '☕', desc: 'Fuel for midnight sprints' },
  { id: 'laptop', name: 'Dev Terminal', icon: '💻', desc: 'Code editor & compiler' },
  { id: 'idea', name: 'Curious Idea', icon: '💡', desc: 'Doubting the default' },
  { id: 'squad', name: 'Party / Squad', icon: '🤝', desc: '2-4 dedicated builders' },
]

export function About() {
  const [grid, setGrid] = useState<(CraftingItem | null)[]>([
    INGREDIENTS[0],
    INGREDIENTS[1],
    null,
    INGREDIENTS[2],
    INGREDIENTS[3],
    null,
    null,
    null,
    null,
  ])
  const [crafted, setCrafted] = useState(false)

  const handleCellClick = (index: number) => {
    sound.playClick()
    const current = grid[index]
    if (current) {
      // Remove item
      const next = [...grid]
      next[index] = null
      setGrid(next)
      setCrafted(false)
    } else {
      // Pick first unplaced item or cycle
      const unplaced = INGREDIENTS.find((item) => !grid.includes(item)) || INGREDIENTS[index % INGREDIENTS.length]
      const next = [...grid]
      next[index] = unplaced
      setGrid(next)
    }
  }

  const handleCraft = () => {
    sound.playLevelUp()
    setCrafted(true)
  }

  const handleReset = () => {
    sound.playClick()
    setGrid([INGREDIENTS[0], INGREDIENTS[1], null, INGREDIENTS[2], INGREDIENTS[3], null, null, null, null])
    setCrafted(false)
  }

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#0a0c10] border-t-2 border-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 mc-bedrock-pattern opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/60 border border-white/20 mb-4">
            <Flame className="size-3.5 text-[#ff773d]" />
            <span className="font-pixel text-[10px] text-[#ff773d] tracking-widest uppercase">
              SECTOR 01 · THE LORE
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            ABOUT PICSEL
          </h2>
          <p className="mt-4 text-white/70 font-sans text-sm sm:text-base leading-relaxed">
            Our vision is to turn student curiosity into prototypes that solve real problems, push technical boundaries,
            and make room for ideas not yet explored.
          </p>
          <p className="mt-2 text-white/55 font-sans text-xs sm:text-sm leading-relaxed">
            Presented by <span className="text-white font-semibold">VESIT-MCA</span> in joint venture with the{' '}
            <span className="text-[#ff9f43] font-semibold">SPICE</span> student enhancement committee.
          </p>
        </div>

        {/* Narrative & Crafting Table Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Narrative Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="mc-panel p-6 sm:p-8 rounded-xl border-2 border-black shadow-xl">
              <span className="font-pixel text-xs text-[#77c73a] uppercase tracking-wider mb-2 block">
                THE SANDBOX PHILOSOPHY
              </span>
              <h3 className="font-pixel text-lg sm:text-xl text-white mb-4 leading-snug">
                From Raw Blocks to Working Reality.
              </h3>
              <p className="text-white/80 font-sans text-sm sm:text-base leading-relaxed mb-4">
                Minecraft taught an entire generation of problem-solvers that you don&apos;t wait for solutions to be
                given to you. With basic dirt and redstone, hackers built 8-bit computers, automated farms, and
                colossal worlds.
              </p>
              <p className="text-white/80 font-sans text-sm sm:text-base leading-relaxed">
                <span className="text-[#ffdd59] font-semibold font-pixel text-xs">PICSEL</span> takes that exact ethos
                out of the sandbox and into software engineering. Over a 24-hour sprint at the VESIT campus,
                students trade passive theories for working prototypes across three distinct dimensional tracks.
              </p>
            </div>

            {/* 3 Dimensional Progression Pillars */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-[#141b10] border border-[#5da433]/50">
                <div className="font-pixel text-[11px] text-[#77c73a] mb-1">01 · OVERWORLD</div>
                <h4 className="font-pixel text-xs text-white mb-2">GATHER</h4>
                <p className="text-white/70 text-xs font-sans">
                  Spot persistent daily frictions, campus roadblocks, and community challenges.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#22100d] border border-[#e64326]/50">
                <div className="font-pixel text-[11px] text-[#ff5722] mb-1">02 · NETHER</div>
                <h4 className="font-pixel text-xs text-white mb-2">FORGE</h4>
                <p className="text-white/70 text-xs font-sans">
                  Test under extreme heat. Architect resilient cybersecurity, fintech, and distributed stacks.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#1a0e28] border border-[#9c38cf]/50">
                <div className="font-pixel text-[11px] text-[#c084fc] mb-1">03 · THE END</div>
                <h4 className="font-pixel text-xs text-white mb-2">CONQUER</h4>
                <p className="text-white/70 text-xs font-sans">
                  Slay the impossible with multi-agent AI swarms, WebGPU spatial interfaces, and pitch to victory.
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Crafting Table */}
          <div className="lg:col-span-5">
            <div className="mc-panel p-6 sm:p-8 rounded-xl border-3 border-black shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex items-center gap-2">
                  <Hammer className="size-4 text-[#ffaa00]" />
                  <span className="font-pixel text-xs text-white uppercase tracking-wider">
                    CRAFTING TABLE (3x3)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset Crafting Grid"
                  className="p-1.5 rounded hover:bg-black/60 text-white/50 hover:text-white transition-colors"
                >
                  <RefreshCw className="size-3.5" />
                  <span className="sr-only">Reset</span>
                </button>
              </div>

              {/* Crafting Grid & Output arrow */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 my-4">
                {/* 3x3 Grid */}
                <div className="grid grid-cols-3 gap-2 p-3 bg-[#11131a] rounded-lg border-2 border-black shadow-inner">
                  {grid.map((cell, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleCellClick(idx)}
                      title={cell ? cell.name : 'Empty Crafting Slot'}
                      className="size-14 sm:size-16 mc-slot rounded flex flex-col items-center justify-center transition-all hover:border-[#77c73a] relative group"
                    >
                      {cell ? (
                        <>
                          <span className="text-2xl sm:text-3xl">{cell.icon}</span>
                          <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 hidden group-hover:block z-30 bg-black/95 text-[9px] text-[#ffdd59] font-pixel whitespace-nowrap px-2 py-1 rounded border border-white/20">
                            {cell.name}
                          </span>
                        </>
                      ) : (
                        <span className="text-white/10 font-pixel text-xs">+</span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Arrow */}
                <div className="flex flex-col items-center justify-center">
                  <span className="font-pixel text-xl sm:text-2xl text-white/40">➔</span>
                </div>

                {/* Output Slot */}
                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={handleCraft}
                    title="Craft PICSEL Trophy"
                    className={`size-20 sm:size-24 rounded-lg flex flex-col items-center justify-center border-2 transition-all cursor-pointer ${
                      crafted
                        ? 'bg-[#251f08] border-[#ffdd59] shadow-[0_0_20px_#ffdd59]'
                        : 'mc-slot border-black hover:border-[#ffdd59]'
                    }`}
                  >
                    <span className="text-4xl animate-bounce">🏆</span>
                    <span className="font-pixel text-[9px] text-[#ffdd59] mt-1 text-center">
                      {crafted ? 'ENCHANTED!' : 'CRAFT!'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Craft Button & Status */}
              <div className="mt-6 pt-4 border-t border-white/10 text-center">
                <button
                  type="button"
                  onClick={handleCraft}
                  className="w-full mc-btn-wood py-3 rounded font-pixel text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="size-4 text-[#ffdd59]" />
                  <span>FORGE CHAMPION RECIPE</span>
                </button>

                {crafted && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 font-pixel text-[11px] text-[#55ff55] mc-text-shadow"
                  >
                    ✨ RECIPE UNLOCKED: Curiosity + Code + Coffee = PICSEL Victory!
                  </motion.p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
