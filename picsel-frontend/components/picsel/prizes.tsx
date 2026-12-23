'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Award, Crown, Gift, RotateCcw, Sparkles, Trophy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { assetPath, PRIZES, SPECIAL_BOUNTIES } from '@/lib/site'
import { sound } from '@/lib/sound'

const HITS_TO_BREAK = 3

const DIAMOND_DROPS = [
  { id: 'd-center', x: 0, peakY: -115, restY: -42, rot: 0, size: 'size-18 sm:size-22', delay: 0.04 },
  { id: 'd-left-1', x: -86, peakY: -96, restY: -16, rot: -16, size: 'size-12 sm:size-14', delay: 0.08 },
  { id: 'd-right-1', x: 88, peakY: -102, restY: -18, rot: 18, size: 'size-12 sm:size-14', delay: 0.1 },
  { id: 'd-left-2', x: -46, peakY: -78, restY: 16, rot: -10, size: 'size-10 sm:size-12', delay: 0.14 },
  { id: 'd-right-2', x: 50, peakY: -82, restY: 14, rot: 12, size: 'size-10 sm:size-12', delay: 0.16 },
]

const DEEPSLATE_CHIPS = [
  { x: -72, y: 42, color: '#3b4048', delay: 0 },
  { x: 68, y: 38, color: '#505660', delay: 0.02 },
  { x: -44, y: 66, color: '#272b31', delay: 0.04 },
  { x: 46, y: 68, color: '#38d9e5', delay: 0.03 },
  { x: -18, y: 74, color: '#454b54', delay: 0.05 },
  { x: 22, y: 62, color: '#2c3037', delay: 0.01 },
]

const podiumPool = PRIZES.reduce(
  (total, prize) => total + Number(prize.reward.replace(/[^\d]/g, '')),
  0,
)

function DiamondOreBlock({ hitCount }: { hitCount: number }) {
  return (
    <div className="relative flex size-44 items-center justify-center sm:size-52">
      {/* Subtle cyan ore glow that intensifies with each strike */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-[#4dedf4] blur-2xl transition-opacity duration-200"
        style={{ opacity: 0.16 + hitCount * 0.1 }}
      />

      {/* Uploaded Deepslate Diamond Ore Asset */}
      <img
        src={assetPath('/picsel/diamond-ore.png')}
        alt="Minecraft Deepslate Diamond Ore"
        draggable={false}
        style={{ imageRendering: 'pixelated' }}
        className="relative z-10 size-full select-none object-contain drop-shadow-[0_18px_34px_rgba(0,0,0,0.65)]"
      />

      {/* Progressive Minecraft Crack Overlay per click (1..2) */}
      {hitCount > 0 && (
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 size-full"
        >
          <g stroke="#080c12" strokeWidth="3.2" fill="none" strokeLinecap="square" opacity={0.88}>
            <path d="M50 48 L56 40 L52 30" />
            <path d="M50 48 L41 54 L34 50" />
            <path d="M56 40 L68 38 L74 44" />
            {hitCount >= 2 && (
              <>
                <path d="M41 54 L37 66 L26 73" />
                <path d="M52 30 L45 18 M56 40 L62 60 L72 68" />
                <path d="M34 50 L20 42 M68 38 L80 26" />
                <path d="M62 60 L54 78 L46 84" />
              </>
            )}
          </g>
        </svg>
      )}
    </div>
  )
}

export function Prizes() {
  const [hitCount, setHitCount] = useState(0)
  const [swingSeq, setSwingSeq] = useState(0)
  const [phase, setPhase] = useState<'intact' | 'popping' | 'revealed'>('intact')
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (revealTimerRef.current) clearTimeout(revealTimerRef.current)
    }
  }, [])

  const remainingHits = Math.max(0, HITS_TO_BREAK - hitCount)
  const integrityPercent = Math.round((remainingHits / HITS_TO_BREAK) * 100)

  const handleMineClick = () => {
    if (phase !== 'intact') return
    const next = hitCount + 1
    setSwingSeq((c) => c + 1)
    setHitCount(next)
    if (next >= HITS_TO_BREAK) {
      sound.playLevelUp()
      setPhase('popping')
      if (revealTimerRef.current) clearTimeout(revealTimerRef.current)
      revealTimerRef.current = setTimeout(() => {
        setPhase('revealed')
      }, 950)
    } else {
      sound.playClick()
    }
  }

  const handleResetOre = () => {
    if (revealTimerRef.current) clearTimeout(revealTimerRef.current)
    sound.playClick()
    setHitCount(0)
    setSwingSeq(0)
    setPhase('intact')
  }

  return (
    <section
      id="prizes"
      data-ore-mined={phase === 'revealed' ? 'true' : 'false'}
      className="relative flex flex-1 flex-col justify-start overflow-hidden border-t border-white/15 bg-[#172132] pt-[132px] pb-6 sm:pt-[148px] sm:pb-8"
    >
      <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-35" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Consistent Section Header matching Problem Statements & Sponsors */}
        <header className="mx-auto mb-5 sm:mb-6 max-w-3xl text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded bg-[#233047]/90 border border-white/20 px-3.5 py-1">
            <Trophy className="size-3.5 text-[#ffd700]" />
            <span className="font-pixel text-[11px] uppercase tracking-widest text-[#ffd700]">
              SECTOR 04 · THE DIAMOND VAULT
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            PRIZE POOL &amp; BOUNTIES
          </h2>
          <p className="mt-2 text-white/85 font-sans text-sm sm:text-base leading-relaxed">
            {phase === 'revealed'
              ? 'Diamonds extracted! Inspect the podium vault and dimensional guild bounties below.'
              : phase === 'popping'
                ? 'Ore shattered! Diamonds dropping from the vault...'
                : 'Strike the Deepslate Diamond Ore with your pickaxe to shatter the vault and unlock the prize pool.'}
          </p>
        </header>

        <AnimatePresence mode="wait">
          {phase !== 'revealed' ? (
            /* Intact Mining & Diamond Pop-Out Stage: breaks strictly on user click */
            <motion.div
              key="ore-mining-stage"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28 }}
              className="relative flex w-full flex-1 flex-col items-center justify-center pb-10"
            >
              <button
                type="button"
                onClick={handleMineClick}
                disabled={phase === 'popping'}
                aria-label={
                  phase === 'popping'
                    ? 'Diamond ore shattered, dropping diamonds!'
                    : `Mine Deepslate Diamond Ore (${hitCount} of ${HITS_TO_BREAK} hits)`
                }
                className="relative flex flex-col items-center rounded-xl p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4dedf4]"
              >
                <div className="relative flex size-44 items-center justify-center sm:size-52">
                  {/* Intact / Cracking Ore that shatters on final hit */}
                  {phase === 'intact' ? (
                    <motion.div
                      key={`ore-shake-${hitCount}`}
                      animate={
                        hitCount > 0
                          ? { scale: [1, 0.91, 1.03, 1], rotate: [0, -3, 2, 0] }
                          : { scale: 1, rotate: 0 }
                      }
                      transition={{ duration: 0.22 }}
                    >
                      <DiamondOreBlock hitCount={hitCount} />
                    </motion.div>
                  ) : (
                    <>
                      {/* Ore crumble flash */}
                      <motion.div
                        initial={{ scale: 1, opacity: 0.9 }}
                        animate={{ scale: [1, 1.15, 0.2], opacity: [0.9, 0.85, 0] }}
                        transition={{ duration: 0.26, ease: 'easeOut' }}
                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                      >
                        <DiamondOreBlock hitCount={2} />
                      </motion.div>

                      {/* Scattering Deepslate Rock Fragments */}
                      {DEEPSLATE_CHIPS.map((chip, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                          animate={{ x: chip.x, y: [-12, chip.y], opacity: [1, 1, 0], scale: [1, 0.85, 0.4] }}
                          transition={{ duration: 0.55, delay: chip.delay, ease: 'easeOut' }}
                          style={{ backgroundColor: chip.color }}
                          className="pointer-events-none absolute z-20 size-3 border border-black/60"
                        />
                      ))}

                      {/* Popping Real Minecraft Diamonds arcing out of broken ore */}
                      {DIAMOND_DROPS.map((drop) => (
                        <motion.img
                          key={drop.id}
                          src={assetPath('/picsel/diamond.png')}
                          alt="Extracted Minecraft Diamond"
                          style={{ imageRendering: 'pixelated' }}
                          initial={{ x: 0, y: 12, scale: 0.25, opacity: 0, rotate: 0 }}
                          animate={{
                            x: [0, drop.x * 0.72, drop.x],
                            y: [12, drop.peakY, drop.restY],
                            scale: [0.25, 1.2, 1],
                            opacity: [0, 1, 1],
                            rotate: [0, drop.rot * 0.6, drop.rot],
                          }}
                          transition={{ duration: 0.68, delay: drop.delay, ease: [0.22, 1, 0.36, 1] }}
                          className={`pointer-events-none absolute z-30 select-none ${drop.size} drop-shadow-[0_0_20px_rgba(77,237,244,0.9)]`}
                        />
                      ))}
                    </>
                  )}
                </div>

                {/* Swinging Uploaded Wooden Pickaxe on Strike */}
                <AnimatePresence>
                  {swingSeq > 0 && (
                    <motion.img
                      key={`pickaxe-strike-${swingSeq}`}
                      src={assetPath('/picsel/wooden-pickaxe.webp')}
                      alt=""
                      aria-hidden="true"
                      style={{ imageRendering: 'pixelated' }}
                      initial={{ opacity: 1, rotate: 24, x: 36, y: -24, scale: 1 }}
                      animate={{ opacity: [1, 1, 0], rotate: [24, -42, -18], x: [36, -6, 10], y: [-24, 18, 8] }}
                      transition={{ duration: 0.34, ease: 'easeOut' }}
                      className="pointer-events-none absolute right-2 top-2 z-30 size-16 select-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.7)]"
                    />
                  )}
                </AnimatePresence>

                {/* Cyan Shard Spark on pre-break hits */}
                {phase === 'intact' && swingSeq > 0 && (
                  <motion.img
                    key={`chip-${swingSeq}`}
                    src={assetPath('/picsel/diamond.png')}
                    alt=""
                    aria-hidden="true"
                    style={{ imageRendering: 'pixelated' }}
                    initial={{ opacity: 0.95, scale: 0.45, y: 0 }}
                    animate={{ opacity: 0, scale: 0.75, y: -56 }}
                    transition={{ duration: 0.42, ease: 'easeOut' }}
                    className="pointer-events-none absolute top-10 z-30 size-8 select-none"
                  />
                )}
              </button>

              {/* Block Integrity Bar & Action Prompt */}
              <div className="mt-3 w-full max-w-xs text-center">
                <div className="mb-1.5 flex items-center justify-between font-pixel text-[10px] tracking-wider text-[#9beff5]">
                  <span>{phase === 'popping' ? 'ORE SHATTERED!' : 'DEEPSLATE DIAMOND ORE'}</span>
                  <span>{integrityPercent}% HP</span>
                </div>
                <div className="h-3 overflow-hidden rounded-sm border-2 border-black bg-[#09121b] shadow-inner">
                  <div
                    className="h-full bg-gradient-to-r from-[#1ca7b8] to-[#5ef5ff] transition-all duration-200"
                    style={{ width: `${integrityPercent}%` }}
                  />
                </div>
                <div className="mt-4 inline-flex items-center gap-2 rounded border border-[#4dedf4]/45 bg-[#101c2c]/90 px-4 py-1.5 font-pixel text-[10px] sm:text-[11px] tracking-wider text-[#4dedf4] shadow-lg">
                  <span>
                    {phase === 'popping'
                      ? 'DIAMONDS DROPPING · UNLOCKING VAULT...'
                      : hitCount === 0
                        ? 'CLICK ORE TO MINE (3 HITS)'
                        : `CRACKING ORE · ${remainingHits} ${remainingHits === 1 ? 'HIT' : 'HITS'} LEFT`}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Revealed Diamond Vault Stage */
            <motion.div
              key="vault-unlocked-stage"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {/* Extracted Diamond Jackpot Summary Bar */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-[#4dedf4]/45 bg-[#0f1d2c]/95 px-5 py-3.5 shadow-[0_0_32px_rgba(77,237,244,0.16)]">
                <div className="flex items-center gap-3.5">
                  <div className="flex items-center -space-x-2">
                    <img
                      src={assetPath('/picsel/diamond.png')}
                      alt="Diamond"
                      style={{ imageRendering: 'pixelated' }}
                      className="size-10 drop-shadow-[0_0_12px_rgba(77,237,244,0.85)]"
                    />
                    <img
                      src={assetPath('/picsel/diamond.png')}
                      alt=""
                      aria-hidden="true"
                      style={{ imageRendering: 'pixelated' }}
                      className="size-8 opacity-90 drop-shadow-[0_0_10px_rgba(77,237,244,0.75)]"
                    />
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#4dedf4]">
                      Diamonds Extracted · Vault Unlocked
                    </span>
                    <p className="font-pixel text-lg sm:text-2xl text-[#55ff55] mc-text-shadow">
                      ₹{podiumPool.toLocaleString('en-IN')}+ Podium + ₹15,000+ Bounties
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetOre}
                  className="mc-btn-stone inline-flex items-center gap-1.5 rounded px-3.5 py-2 font-pixel text-[10px] tracking-wider"
                >
                  <RotateCcw className="size-3.5" />
                  <span>RESET ORE</span>
                </button>
              </div>

              {/* 3 Symmetrical Podium Cards */}
              <div className="mb-5 grid items-stretch gap-4 md:grid-cols-3 md:gap-5">
                {PRIZES.map((prize) => {
                  const isFirst = prize.rank === '01'
                  return (
                    <div
                      key={prize.rank}
                      className={`relative flex flex-col justify-between rounded-xl mc-panel p-5 border-2 shadow-xl ${
                        isFirst
                          ? 'border-[#4dedf4] bg-[#0c1a24] shadow-[0_0_28px_rgba(77,237,244,0.22)]'
                          : prize.rank === '02'
                            ? 'border-[#e64326] bg-[#1a0f0d]'
                            : 'border-[#ffaa00] bg-[#1a140a]'
                      }`}
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {isFirst && (
                              <img
                                src={assetPath('/picsel/diamond.png')}
                                alt=""
                                aria-hidden="true"
                                style={{ imageRendering: 'pixelated' }}
                                className="size-6 shrink-0"
                              />
                            )}
                            <span
                              className="font-pixel text-xl sm:text-2xl font-bold"
                              style={{ color: prize.color }}
                            >
                              #{prize.rank}
                            </span>
                          </div>
                          <span
                            className="inline-flex items-center gap-1 rounded px-2.5 py-1 font-pixel text-[9px] uppercase tracking-wider"
                            style={{
                              backgroundColor: `${prize.color}20`,
                              color: prize.color,
                              border: `1px solid ${prize.color}60`,
                            }}
                          >
                            {isFirst && <Crown className="size-3" />}
                            {prize.badge}
                          </span>
                        </div>

                        <h3 className="font-pixel text-sm sm:text-base text-white leading-snug">
                          {prize.tier}
                        </h3>

                        <div className="my-3.5 rounded border border-white/10 bg-black/55 px-3 py-2.5 text-center">
                          <span className="mb-0.5 block font-pixel text-[9px] text-white/55">
                            CASH BOUNTY
                          </span>
                          <span className="font-pixel text-lg sm:text-xl text-[#55ff55] mc-text-shadow">
                            {prize.reward}
                          </span>
                        </div>

                        <ul className="space-y-2">
                          {prize.loot.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 font-sans text-xs text-white/85 leading-snug"
                            >
                              <Sparkles
                                className="mt-0.5 size-3.5 shrink-0"
                                style={{ color: prize.color }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Special Dimensional Bounties Strip */}
              <div className="mc-panel rounded-xl border-2 border-black p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Gift className="size-4 text-[#ffdd59]" />
                  <h3 className="font-pixel text-xs sm:text-sm tracking-wider text-white">
                    SPECIAL DIMENSIONAL BOUNTIES &amp; GUILD PRIZES
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {SPECIAL_BOUNTIES.map((bounty) => (
                    <div
                      key={bounty.title}
                      className="rounded-lg border border-white/10 bg-[#11131a] p-3.5 transition-colors hover:border-[#ffdd59]/50"
                    >
                      <div className="mb-1.5 flex items-center justify-between">
                        <Award className="size-4 text-[#ffdd59]" />
                        <span className="font-pixel text-xs text-[#55ff55]">{bounty.reward}</span>
                      </div>
                      <h4 className="mb-1 font-pixel text-[11px] leading-snug text-white">
                        {bounty.title}
                      </h4>
                      <p className="font-sans text-[11px] leading-relaxed text-white/70">
                        {bounty.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
