'use client'

import { motion } from 'framer-motion'
import { Award, Crown, Gift, Sparkles, Trophy } from 'lucide-react'
import React from 'react'
import { PRIZES, SPECIAL_BOUNTIES } from '@/lib/site'

const podiumPool = PRIZES.reduce(
  (total, prize) => total + Number(prize.reward.replace(/[^\d]/g, '')),
  0,
)

export function Prizes() {
  return (
    <section id="prizes" className="relative py-24 sm:py-32 bg-[#090b0f] border-t-2 border-black overflow-hidden">
      <div className="absolute inset-0 mc-bedrock-pattern opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/60 border border-white/20 mb-4">
            <Trophy className="size-3.5 text-[#ffd700]" />
            <span className="font-pixel text-[10px] text-[#ffd700] tracking-widest uppercase">
              SECTOR 04 · THE DUNGEON VAULT
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            PRIZE POOL & BOUNTIES
          </h2>
          <p className="mt-4 text-white/70 font-sans text-sm sm:text-base leading-relaxed">
            Claim legendary loot, diamond-tier trophies, incubation pathways, and cash bounties awaiting the bravest
            builders.
          </p>
        </div>

        <div className="mx-auto mb-14 max-w-xl rounded-xl border border-[#ffdd59]/30 bg-[#ffdd59]/[0.06] px-6 py-5 text-center shadow-[0_0_35px_rgba(255,221,89,0.08)]">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ffdd59]">Podium prize pool</span>
          <p className="mt-2 font-pixel text-2xl text-white sm:text-3xl">
            ₹{podiumPool.toLocaleString('en-IN')}+
          </p>
          <p className="mt-2 text-xs text-white/55">Special bounties are listed separately below.</p>
        </div>

        {/* Podium Cards (3 Main Ranks) */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch mb-16">
          {PRIZES.map((prize, idx) => {
            const isFirst = prize.rank === '01'
            return (
              <motion.div
                key={prize.rank}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`relative rounded-xl mc-panel p-6 sm:p-8 flex flex-col justify-between border-2 transition-transform hover:-translate-y-2 shadow-2xl ${
                  isFirst
                    ? 'border-[#4dedf4] bg-[#0c1a24] shadow-[0_0_30px_rgba(77,237,244,0.25)] md:-translate-y-4'
                    : prize.rank === '02'
                    ? 'border-[#e64326] bg-[#1a0f0d]'
                    : 'border-[#ffaa00] bg-[#1a140a]'
                }`}
              >
                {/* Crown / Trophy Floating Badge */}
                {isFirst && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-4 py-1 rounded bg-[#4dedf4] text-black font-pixel text-[10px] tracking-wider uppercase font-bold shadow-lg flex items-center gap-1.5">
                    <Crown className="size-3.5" />
                    <span>GRAND CHAMPION</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-pixel text-2xl sm:text-3xl font-bold" style={{ color: prize.color }}>
                      #{prize.rank}
                    </span>
                    <span
                      className="font-pixel text-[10px] px-2.5 py-1 rounded uppercase tracking-wider"
                      style={{
                        backgroundColor: `${prize.color}20`,
                        color: prize.color,
                        border: `1px solid ${prize.color}60`,
                      }}
                    >
                      {prize.badge}
                    </span>
                  </div>

                  <h3 className="font-pixel text-base sm:text-lg text-white mb-2 leading-snug">
                    {prize.tier}
                  </h3>

                  <div className="my-4 py-3 px-4 rounded bg-black/60 border border-white/10 text-center">
                    <span className="text-[10px] font-pixel text-white/50 block mb-1">
                      CASH BOUNTY
                    </span>
                    <span className="font-pixel text-xl sm:text-2xl text-[#55ff55] mc-text-shadow">
                      {prize.reward}
                    </span>
                  </div>

                  <p className="font-pixel text-[11px] text-white/60 uppercase tracking-wider mb-3">
                    LOOT CRATE CONTENTS:
                  </p>
                  <ul className="space-y-2.5 mb-6">
                    {prize.loot.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-white/85 font-sans">
                        <Sparkles className="size-3.5 shrink-0 mt-0.5" style={{ color: prize.color }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 text-center">
                  <span className="font-pixel text-[10px] text-white/40">
                    CERTIFIED BY VESIT-MCA & SPICE
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Special Dimensional Bounties Grid */}
        <div className="mc-panel p-6 sm:p-8 rounded-xl border-2 border-black">
          <div className="flex items-center gap-2 mb-6">
            <Gift className="size-5 text-[#ffdd59]" />
            <h3 className="font-pixel text-sm sm:text-base text-white tracking-wider">
              SPECIAL DIMENSIONAL BOUNTIES & GUILD PRIZES
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SPECIAL_BOUNTIES.map((bounty) => (
              <div
                key={bounty.title}
                className="p-4 rounded-lg bg-[#11131a] border border-white/10 hover:border-[#ffdd59]/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <Award className="size-4 text-[#ffdd59]" />
                  <span className="font-pixel text-xs text-[#55ff55]">{bounty.reward}</span>
                </div>
                <h4 className="font-pixel text-xs text-white mb-2 leading-snug">
                  {bounty.title}
                </h4>
                <p className="text-white/70 font-sans text-xs leading-relaxed">
                  {bounty.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
