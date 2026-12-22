'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, ChevronDown, Compass, Cpu, Flag, Gem, Map, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import { FAQS } from '@/lib/site'
import { sound } from '@/lib/sound'

const ITEM_ICONS: Record<string, { icon: React.ReactNode; color: string }> = {
  compass: { icon: <Compass className="size-4" />, color: '#ff5722' },
  banner: { icon: <Flag className="size-4" />, color: '#ffdd59' },
  redstone: { icon: <Cpu className="size-4" />, color: '#ff4757' },
  map: { icon: <Map className="size-4" />, color: '#d9b479' },
  star: { icon: <Sparkles className="size-4" />, color: '#c084fc' },
  emerald: { icon: <Gem className="size-4" />, color: '#55ff55' },
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const handleToggle = (idx: number) => {
    sound.playClick()
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq" className="relative flex-1 flex flex-col justify-center py-20 sm:py-24 bg-[#1a2333] border-t border-white/15 overflow-hidden">
      <div className="absolute inset-0 mc-bedrock-pattern opacity-35 pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/60 border border-[#ffdd59]/30 mb-4">
            <BookOpen className="size-3.5 text-[#ffdd59]" />
            <span className="font-pixel text-[10px] text-[#ffdd59] tracking-widest uppercase">
              SECTOR 08 · ENCHANTED SURVIVAL GUIDEBOOK
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            ADVENTURER&apos;S FAQ
          </h2>
          <p className="mt-4 text-white/70 font-sans text-sm sm:text-base leading-relaxed">
            Flip through the enchanted recipe book before spawning at the VESIT campus server.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            const badge = ITEM_ICONS[faq.item] ?? ITEM_ICONS.compass
            return (
              <div
                key={faq.q}
                className={`mc-panel rounded-xl border-2 overflow-hidden transition-all shadow-md ${
                  isOpen ? 'border-[#77c73a]/60 shadow-[0_0_24px_rgba(119,199,58,0.12)]' : 'border-black'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-black/40 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/15 bg-black/70 shadow-inner"
                      style={{ color: badge.color }}
                      aria-hidden="true"
                    >
                      {badge.icon}
                    </span>
                    <div>
                      <span
                        className="mb-1 block font-mono text-[9px] font-semibold uppercase tracking-[0.2em]"
                        style={{ color: badge.color }}
                      >
                        {faq.tag}
                      </span>
                      <h3 className="font-pixel text-xs sm:text-sm text-white tracking-wide leading-snug">
                        {faq.q}
                      </h3>
                    </div>
                  </div>
                  <span
                    className={`p-1.5 rounded bg-black/60 text-white/70 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-[#77c73a]' : ''
                    }`}
                  >
                    <ChevronDown className="size-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="mx-5 mb-5 rounded-lg border border-[#d9b479]/25 bg-[#12100c]/85 p-4 text-white/85 font-sans text-sm leading-relaxed sm:mx-6 sm:mb-6">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
