'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, HelpCircle, Plus } from 'lucide-react'
import React, { useState } from 'react'
import { FAQS } from '@/lib/site'
import { sound } from '@/lib/sound'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const handleToggle = (idx: number) => {
    sound.playClick()
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq" className="relative py-24 sm:py-32 bg-[#0a0c10] border-t-2 border-black overflow-hidden">
      <div className="absolute inset-0 mc-bedrock-pattern opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/60 border border-white/20 mb-4">
            <HelpCircle className="size-3.5 text-[#ffdd59]" />
            <span className="font-pixel text-[10px] text-[#ffdd59] tracking-widest uppercase">
              SECTOR 08 · SURVIVAL GUIDEBOOK
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="mt-4 text-white/70 font-sans text-sm sm:text-base leading-relaxed">
            Essential directives for participants before spawning at VESIT.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.q}
                className="mc-panel rounded-xl border-2 border-black overflow-hidden transition-all shadow-md"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-black/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-pixel text-xs text-[#ffdd59]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-pixel text-xs sm:text-sm text-white tracking-wide leading-snug">
                      {faq.q}
                    </h3>
                  </div>
                  <span className={`p-1 rounded bg-black/60 text-white/70 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#77c73a]' : ''}`}>
                    <ChevronDown className="size-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 sm:p-6 pt-0 border-t border-white/10 text-white/80 font-sans text-sm leading-relaxed">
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
