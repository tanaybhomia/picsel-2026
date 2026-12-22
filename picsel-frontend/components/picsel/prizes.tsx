'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Award, Crown, Gift, Pickaxe, Sparkles, Trophy } from 'lucide-react'
import React, { useRef, useState } from 'react'
import { PRIZES, SPECIAL_BOUNTIES } from '@/lib/site'
import { sound } from '@/lib/sound'

const podiumPool = PRIZES.reduce(
  (total, prize) => total + Number(prize.reward.replace(/[^\d]/g, '')),
  0,
)

function DiamondBlockSvg({ crackStage, shattered }: { crackStage: number; shattered: boolean }) {
  if (shattered) {
    return (
      <div className="relative flex size-36 items-center justify-center sm:size-44">
        {/* Bursting Diamonds */}
        {[
          { x: -38, y: -26, delay: 0, rot: -18 },
          { x: 36, y: -30, delay: 0.06, rot: 22 },
          { x: -24, y: 28, delay: 0.1, rot: -10 },
          { x: 34, y: 24, delay: 0.14, rot: 14 },
        ].map((d, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 24 24"
            initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
            animate={{ scale: 1, x: d.x, y: d.y, opacity: 1, rotate: d.rot }}
            transition={{ type: 'spring', stiffness: 260, damping: 16, delay: d.delay }}
            className="absolute size-10 drop-shadow-[0_0_12px_rgba(77,237,244,0.85)]"
            aria-hidden="true"
          >
            <path fill="#116a7b" d="M7 3h10l5 6-10 12L2 9z" />
            <path fill="#4dedf4" d="M8 4h8l4 5-8 10L4 9z" />
            <path fill="#b8fcff" d="M8 5h4l2 4-4 6-4-6z" />
          </motion.svg>
        ))}

        {/* Center Crown Diamond */}
        <motion.svg
          viewBox="0 0 32 32"
          initial={{ scale: 0.4, rotate: -20 }}
          animate={{ scale: [0.4, 1.2, 1], rotate: 0, y: [0, -6, 0] }}
          transition={{
            scale: { duration: 0.45 },
            y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative z-10 size-24 drop-shadow-[0_0_25px_rgba(77,237,244,0.95)]"
          aria-hidden="true"
        >
          <path fill="#0f5c6b" d="M9 4h14l7 8-14 16L2 12z" />
          <path fill="#38d9e5" d="M10 6h12l6 6-12 14L4 12z" />
          <path fill="#8cf6fc" d="M11 7h6l4 5-6 10-7-10z" />
          <path fill="#ffffff" opacity="0.7" d="M11 8h4l2 3-3 4-3-4z" />
        </motion.svg>
      </div>
    )
  }

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="size-36 drop-shadow-[0_12px_28px_rgba(77,237,244,0.45)] sm:size-44"
    >
      {/* Outer Border */}
      <rect x="4" y="4" width="56" height="56" rx="3" fill="#0d5b68" stroke="#062d35" strokeWidth="3" />
      {/* Base Diamond Block Teal */}
      <rect x="8" y="8" width="48" height="48" fill="#2cc7d4" />
      {/* Pixel Texture Highlights & Shading */}
      <rect x="8" y="8" width="16" height="16" fill="#7ff8ff" />
      <rect x="24" y="8" width="16" height="8" fill="#5ce8f2" />
      <rect x="40" y="8" width="16" height="16" fill="#42d6e3" />
      <rect x="16" y="24" width="24" height="16" fill="#6af0f7" />
      <rect x="40" y="24" width="16" height="24" fill="#1fa7b8" />
      <rect x="8" y="40" width="24" height="16" fill="#1993a3" />
      <rect x="32" y="44" width="24" height="12" fill="#147a8a" />
      {/* Sparkle Pixels */}
      <rect x="12" y="12" width="6" height="6" fill="#ffffff" opacity="0.85" />
      <rect x="24" y="28" width="6" height="6" fill="#d4feff" opacity="0.8" />

      {/* Progressive Minecraft Crack Overlay Stages (1 -> 9) */}
      {crackStage >= 1 && (
        <g stroke="#081a1f" strokeWidth="2.2" fill="none" strokeLinecap="square" opacity={0.85}>
          <path d="M30 28 L34 24 L32 18" />
          {crackStage >= 2 && <path d="M30 28 L24 32 L20 30" />}
          {crackStage >= 3 && <path d="M34 24 L42 22 L46 26" />}
          {crackStage >= 4 && <path d="M24 32 L22 40 L16 44" />}
          {crackStage >= 5 && <path d="M32 18 L28 10 M34 24 L38 36 L44 40" />}
          {crackStage >= 6 && <path d="M20 30 L12 24 M42 22 L50 14" />}
          {crackStage >= 7 && <path d="M38 36 L34 50 L28 54" />}
          {crackStage >= 8 && <path d="M16 44 L10 52 M44 40 L52 48" />}
          {crackStage >= 9 && (
            <path d="M28 10 L18 12 M46 26 L54 32 M22 40 L34 38" strokeWidth="2.8" />
          )}
        </g>
      )}
    </svg>
  )
}

export function Prizes() {
  const miningStageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: miningStageRef,
    offset: ['start 85%', 'end 40%'],
  })

  const [scrollStage, setScrollStage] = useState(0)
  const [clickBonus, setClickBonus] = useState(0)
  const [swingCount, setSwingCount] = useState(0)
  const [hasCelebrated, setHasCelebrated] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const mapped = Math.min(10, Math.max(0, Math.round(latest * 10)))
    if (mapped > scrollStage) {
      setSwingCount((c) => c + 1)
    }
    setScrollStage(mapped)
    if (mapped >= 9 && !hasCelebrated) {
      setHasCelebrated(true)
      sound.playLevelUp()
    }
  })

  const totalStage = Math.min(10, scrollStage + clickBonus)
  const shattered = totalStage >= 9
  const integrityPercent = Math.max(0, Math.round(((9 - Math.min(9, totalStage)) / 9) * 100))

  const handleMineClick = () => {
    if (shattered) {
      sound.playXpOrb()
      return
    }
    sound.playClick()
    setSwingCount((c) => c + 1)
    setClickBonus((prev) => {
      const next = prev + 3
      if (scrollStage + next >= 9 && !hasCelebrated) {
        setHasCelebrated(true)
        sound.playLevelUp()
      }
      return next
    })
  }

  return (
    <section id="prizes" className="relative flex-1 flex flex-col justify-center py-20 sm:py-24 bg-[#172132] border-t border-white/15 overflow-hidden">
      <div className="absolute inset-0 mc-bedrock-pattern opacity-35 pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/60 border border-white/20 mb-4">
            <Trophy className="size-3.5 text-[#ffd700]" />
            <span className="font-pixel text-[10px] text-[#ffd700] tracking-widest uppercase">
              SECTOR 04 · THE DIAMOND VAULT
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            PRIZE POOL &amp; BOUNTIES
          </h2>
          <p className="mt-4 text-white/70 font-sans text-sm sm:text-base leading-relaxed">
            Keep scrolling—or click the Diamond Block—to mine through the vault and crack open the prize pool!
          </p>
        </div>

        {/* Scroll-Driven + Clickable Diamond Block Mining Stage */}
        <div
          ref={miningStageRef}
          className="mx-auto mb-16 max-w-3xl rounded-2xl border-2 border-[#4dedf4]/40 bg-[#1a293a]/95 p-6 shadow-[0_0_50px_rgba(77,237,244,0.16)] sm:p-10"
        >
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            {/* Interactive Diamond Block + Swinging Pickaxe */}
            <div className="relative flex flex-col items-center">
              <button
                type="button"
                onClick={handleMineClick}
                aria-label={shattered ? 'Diamond block mined! Prize pool revealed' : 'Mine diamond block to reveal prize pool'}
                className="group relative flex cursor-pointer items-center justify-center rounded-2xl p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4dedf4]"
              >
                <motion.div
                  key={swingCount}
                  animate={
                    shattered
                      ? { scale: 1 }
                      : { scale: [1, 0.94, 1], rotate: [0, -2, 2, 0] }
                  }
                  transition={{ duration: 0.2 }}
                >
                  <DiamondBlockSvg crackStage={totalStage} shattered={shattered} />
                </motion.div>

                {/* Animated Diamond Pickaxe swinging on scroll/click */}
                {!shattered && (
                  <motion.div
                    key={`pick-${swingCount}`}
                    initial={{ rotate: -40, x: 10, y: -12 }}
                    animate={{ rotate: [-40, 22, -25], x: [10, -4, 6], y: [-12, 6, -6] }}
                    transition={{ duration: 0.32, ease: 'easeOut' }}
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -top-2 rounded-full border border-[#4dedf4]/40 bg-[#0d1f29]/90 p-2.5 shadow-[0_0_18px_rgba(77,237,244,0.45)]"
                  >
                    <Pickaxe className="size-7 text-[#4dedf4]" />
                  </motion.div>
                )}
              </button>

              {/* Block Integrity Bar */}
              <div className="mt-2 w-48">
                <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-[#9beff5]">
                  <span>{shattered ? 'MINED!' : 'DIAMOND BLOCK'}</span>
                  <span>{shattered ? '100% LOOT' : `${integrityPercent}% HP`}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-sm border border-black bg-[#071017]">
                  <div
                    className="h-full bg-gradient-to-r from-[#22b8cf] to-[#7ff8ff] transition-all duration-300"
                    style={{ width: `${Math.min(100, Math.round((totalStage / 9) * 100))}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Prize Pool Reveal Card */}
            <div className="flex-1 text-center md:text-left">
              <AnimatePresence mode="wait">
                {shattered ? (
                  <motion.div
                    key="revealed"
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-xl border border-[#4dedf4]/50 bg-[#0e202b] p-6 shadow-[0_0_30px_rgba(77,237,244,0.2)]"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#4dedf4]">
                      <Sparkles className="size-3.5" />
                      Diamonds mined · Podium prize pool unlocked
                    </span>
                    <p className="mt-3 font-pixel text-3xl text-[#55ff55] mc-text-shadow sm:text-4xl">
                      ₹{podiumPool.toLocaleString('en-IN')}+
                    </p>
                    <p className="mt-2 text-xs leading-5 text-white/75">
                      Plus custom Diamond &amp; Netherite trophies, cloud credits, swag kits, and ₹15,000+ in special
                      dimensional bounties below!
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="mining"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="rounded-xl border border-dashed border-[#4dedf4]/35 bg-black/40 p-6"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ffdd59]">
                      Scroll or tap to mine
                    </span>
                    <h3 className="mt-2 font-pixel text-base text-white sm:text-lg">
                      Break the Diamond Block to reveal the prize pool
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-white/65">
                      Each scroll milestone or pickaxe strike cracks the block deeper. Crack stage: {totalStage}/9.
                    </p>
                    <button
                      type="button"
                      onClick={handleMineClick}
                      className="mc-btn-wood mt-4 inline-flex items-center gap-2 rounded px-4 py-2 font-pixel text-[10px] uppercase tracking-wider cursor-pointer"
                    >
                      <Pickaxe className="size-3.5 text-[#4dedf4]" />
                      Strike with Pickaxe
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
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
                className={`relative rounded-xl mc-panel p-6 sm:p-8 flex flex-col justify-between border-2 transition-colors shadow-2xl ${
                  isFirst
                    ? 'border-[#4dedf4] bg-[#0c1a24] shadow-[0_0_30px_rgba(77,237,244,0.25)] md:-translate-y-4'
                    : prize.rank === '02'
                    ? 'border-[#e64326] bg-[#1a0f0d]'
                    : 'border-[#ffaa00] bg-[#1a140a]'
                }`}
              >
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
                    CERTIFIED BY VESIT-MCA &amp; SPICE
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
              SPECIAL DIMENSIONAL BOUNTIES &amp; GUILD PRIZES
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
