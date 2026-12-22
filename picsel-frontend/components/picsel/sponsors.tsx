'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { assetPath } from '@/lib/site'
import { sound } from '@/lib/sound'

type SponsorTier = 'diamond' | 'gold' | 'iron'

interface ChestSlotItem {
  id: string
  name: string
  shortLabel: string
  tier: SponsorTier
  tierLabel: string
  rarity: string
  rarityColor: string
  lore: string
  stackCount: number
}

const DIAMOND_SLOTS: ChestSlotItem[] = [
  {
    id: 'diamond-1',
    name: 'Title Sponsor · Bay I',
    shortLabel: 'TITLE SPONSOR I',
    tier: 'diamond',
    tierLabel: 'Tier 1 · Diamond Sponsorship',
    rarity: 'DIAMOND TIER · OPEN',
    rarityColor: '#4dedf4',
    lore: 'Headline Title Partner — flagship stage billing, portal hub branding, and opening keynote spotlight.',
    stackCount: 64,
  },
  {
    id: 'diamond-2',
    name: 'Title Sponsor · Bay II',
    shortLabel: 'TITLE SPONSOR II',
    tier: 'diamond',
    tierLabel: 'Tier 1 · Diamond Sponsorship',
    rarity: 'DIAMOND TIER · OPEN',
    rarityColor: '#4dedf4',
    lore: 'Co-Title Partner — dedicated dimensional track naming, judging panel seat, and campus showcase booth.',
    stackCount: 64,
  },
]

const GOLD_SLOTS: ChestSlotItem[] = [
  {
    id: 'gold-1',
    name: 'Gold Sponsor · Bay I',
    shortLabel: 'GOLD SPONSOR I',
    tier: 'gold',
    tierLabel: 'Tier 2 · Gold Sponsorship',
    rarity: 'GOLD TIER · OPEN',
    rarityColor: '#ffdd59',
    lore: 'Track Challenge Partner — custom problem track prompt, mentor desk, and developer showcase.',
    stackCount: 32,
  },
  {
    id: 'gold-2',
    name: 'Gold Sponsor · Bay II',
    shortLabel: 'GOLD SPONSOR II',
    tier: 'gold',
    tierLabel: 'Tier 2 · Gold Sponsorship',
    rarity: 'GOLD TIER · OPEN',
    rarityColor: '#ffdd59',
    lore: 'Cloud & API Partner — developer credits, hands-on technical workshop slot, and API bounty prize.',
    stackCount: 32,
  },
  {
    id: 'gold-3',
    name: 'Gold Sponsor · Bay III',
    shortLabel: 'GOLD SPONSOR III',
    tier: 'gold',
    tierLabel: 'Tier 2 · Gold Sponsorship',
    rarity: 'GOLD TIER · OPEN',
    rarityColor: '#ffdd59',
    lore: 'Talent & Ecosystem Partner — recruiting visibility and direct evaluation of finalist prototypes.',
    stackCount: 32,
  },
]

const IRON_SLOTS: ChestSlotItem[] = Array.from({ length: 6 }, (_, idx) => ({
  id: `iron-${idx + 1}`,
  name: `Community Ally #${idx + 1}`,
  shortLabel: `ALLY #${idx + 1}`,
  tier: 'iron',
  tierLabel: 'Tier 3 · Community Sponsorship',
  rarity: 'COMMUNITY TIER · OPEN',
  rarityColor: '#d1d5db',
  lore: 'Community loot slot reserved for dev tools, swag kits, food/beverage perks, and developer allies.',
  stackCount: 16,
}))

const ALL_SLOTS = [...DIAMOND_SLOTS, ...GOLD_SLOTS, ...IRON_SLOTS]

const TOTAL_CHEST_FRAMES = 17 // frames 0..16 extracted cleanly from Xmas_Chest.gif

function TierOreIcon({ tier, index = 0 }: { tier: SponsorTier; index?: number }) {
  if (tier === 'diamond') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-9 sm:size-11 shrink-0">
        <path d="M5 2h6l3 4v4l-3 4H5l-3-4V6l3-4z" fill="#1b7b86" />
        <path d="M5 3h6l2 3v4l-2 3H5L3 10V6l2-3z" fill="#4dedf4" />
        <rect x="5" y="4" width="3" height="2" fill="#c7fbff" />
        <rect x="8" y="8" width="3" height="3" fill="#24b3c0" />
      </svg>
    )
  }

  if (tier === 'gold') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-7 sm:size-8 shrink-0">
        <path d="M3 10l3-5h7l-3 5H3z" fill="#a86400" />
        <path d="M4 9l2.5-4h6l-2.5 4H4z" fill="#ffd700" />
        <rect x="6" y="5" width="4" height="2" fill="#fff29c" />
        <path d="M3 10h7v2H3v-2zm7 0l3-5v2l-3 5v-2z" fill="#d48800" />
      </svg>
    )
  }

  const palette =
    index % 3 === 0
      ? { dark: '#6b7280', main: '#e5e7eb', light: '#ffffff' }
      : index % 3 === 1
        ? { dark: '#1e3a8a', main: '#2563eb', light: '#60a5fa' }
        : { dark: '#7f1d1d', main: '#dc2626', light: '#f87171' }

  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-5 sm:size-6 shrink-0">
      <rect x="4" y="4" width="8" height="8" fill={palette.dark} />
      <rect x="5" y="5" width="6" height="6" fill={palette.main} />
      <rect x="5" y="5" width="3" height="2" fill={palette.light} />
    </svg>
  )
}

/**
 * Plays the exact 17-frame lid opening/closing sequence extracted from Xmas_Chest.gif
 * using a single preloaded horizontal spritesheet (zero flicker, zero jerk).
 */
function XmasChestSprite({ isOpen }: { isOpen: boolean }) {
  const [frameIndex, setFrameIndex] = useState(0)

  useEffect(() => {
    const target = isOpen ? TOTAL_CHEST_FRAMES - 1 : 0
    if (frameIndex === target) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setFrameIndex(target)
      return
    }

    const timer = window.setInterval(() => {
      setFrameIndex((prev) => {
        if (prev < target) return prev + 1
        if (prev > target) return prev - 1
        return prev
      })
    }, 34)

    return () => window.clearInterval(timer)
  }, [frameIndex, isOpen])

  return (
    <motion.div
      animate={{ scale: isOpen ? 1 : 1.9 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: 'center center' }}
      className="relative flex items-center justify-center will-change-transform"
    >
      {/* Soft warm glow behind chest */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2 rounded-full blur-2xl transition-opacity duration-500 ${
          isOpen ? 'bg-[#ffdd59]/35 opacity-100' : 'bg-[#ff5722]/20 opacity-75'
        }`}
      />
      <div
        role="img"
        aria-label={isOpen ? 'Opened Minecraft Sponsor Loot Chest' : 'Closed Minecraft Sponsor Loot Chest'}
        style={{
          backgroundImage: `url(${assetPath('/picsel/chest-spritesheet.png')})`,
          backgroundSize: `${TOTAL_CHEST_FRAMES * 100}% 100%`,
          backgroundPosition: `${(frameIndex / (TOTAL_CHEST_FRAMES - 1)) * 100}% 0%`,
          backgroundRepeat: 'no-repeat',
          imageRendering: 'pixelated',
        }}
        className="relative z-10 size-24 sm:size-28 drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
      />
    </motion.div>
  )
}

export function Sponsors() {
  const [chestOpen, setChestOpen] = useState(false)
  const [inspected, setInspected] = useState<ChestSlotItem>(ALL_SLOTS[0])

  useEffect(() => {
    const handleStep = (event: Event) => {
      const action = (event as CustomEvent<'open' | 'close'>).detail
      if (action === 'open') {
        sound.playLevelUp()
        setChestOpen(true)
      } else if (action === 'close') {
        sound.playClick()
        setChestOpen(false)
      }
    }
    window.addEventListener('picsel-sponsors-chest', handleStep)
    return () => window.removeEventListener('picsel-sponsors-chest', handleStep)
  }, [])

  const toggleChest = () => {
    if (chestOpen) {
      sound.playClick()
      setChestOpen(false)
    } else {
      sound.playLevelUp()
      setChestOpen(true)
    }
  }

  const handleSelectSlot = (item: ChestSlotItem) => {
    sound.playClick()
    setInspected(item)
  }

  return (
    <section
      id="sponsors"
      data-chest-open={chestOpen ? 'true' : 'false'}
      className="relative flex flex-1 flex-col justify-start overflow-hidden border-t border-white/15 bg-[#1e2739] pt-[104px] pb-6 sm:pt-[112px] sm:pb-7"
    >
      <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-35" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Top Section Header — aligned identically to Problem Statements (SECTOR 02) */}
        <header className="mx-auto mb-4 max-w-3xl text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded bg-[#233047]/90 border border-white/20 px-3.5 py-1">
            <Sparkles className="size-3.5 text-[#ffdd59]" />
            <span className="font-pixel text-[11px] uppercase tracking-widest text-[#ffdd59]">
              SECTOR 03 · PARTNER LOOT CHEST
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            SPONSORS &amp; ALLIES
          </h2>
          <p className="mt-2 text-white/85 font-sans text-sm sm:text-base leading-relaxed">
            Scroll to unlatch the chest and inspect our three sponsorship tiers—larger tiers command larger vault bays.
          </p>
        </header>

        {/* Smooth Stage: Loot Card throws upward cleanly from Chest -> Chest rests smoothly underneath */}
        <div className="relative flex w-full flex-1 flex-col items-center justify-between pb-1">
          {/* Upper Area: Thrown-out Large #c6c6c6 Chest Card */}
          <div className="relative flex w-full flex-1 items-center justify-center">
            <AnimatePresence>
              {chestOpen && (
                <motion.div
                  key="thrown-loot-gui"
                  initial={{ opacity: 0, y: 150, scale: 0.4 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 140, scale: 0.4 }}
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full max-w-4xl origin-bottom rounded-sm border-2 border-black bg-[#c6c6c6] p-3.5 shadow-[inset_3px_3px_0_#ffffff,inset_-3px_-3px_0_#555555,0_26px_65px_rgba(0,0,0,0.65)] sm:p-4"
                >
                  {/* Classic Chest Title */}
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-0.5">
                    <span className="font-pixel text-xs sm:text-sm text-[#3f3f3f]">
                      Partner Loot Chest
                    </span>
                    <span className="font-pixel text-[10px] sm:text-[11px] text-[#404040]">
                      0 / {ALL_SLOTS.length} SLOTS FILLED · REVEALS SOON
                    </span>
                  </div>

                  {/* TIER 1: DIAMOND SPONSORS (Biggest Hero Bays) */}
                  <div className="mb-2.5">
                    <div className="mb-1 flex items-center justify-between px-0.5">
                      <span className="font-pixel text-[10px] sm:text-[11px] text-[#115e67]">
                        ◆ TIER 1 · DIAMOND SPONSORS
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#404040]">TITLE BAYS</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {DIAMOND_SLOTS.map((item) => {
                        const isSelected = inspected.id === item.id
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSelectSlot(item)}
                            onMouseEnter={() => setInspected(item)}
                            className={`relative flex h-[80px] sm:h-[88px] items-center justify-between gap-4 bg-[#8b8b8b] px-5 py-2.5 text-left shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] transition-colors hover:bg-[#9c9c9c] cursor-pointer ${
                              isSelected ? 'outline-2 -outline-offset-2 outline-[#4dedf4]' : ''
                            }`}
                          >
                            <div className="flex items-center gap-4 min-w-0">
                              <div className="flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-sm bg-[#232b3a] shadow-[inset_1px_1px_0_#11151d]">
                                <TierOreIcon tier="diamond" />
                              </div>
                              <div className="min-w-0">
                                <span className="block truncate font-pixel text-xs sm:text-sm text-white mc-text-shadow">
                                  {item.shortLabel}
                                </span>
                                <span className="mt-1 block truncate font-sans text-xs sm:text-[13px] font-medium text-[#d8f8ff]">
                                  {item.name} · Open Bay
                                </span>
                              </div>
                            </div>
                            <span className="absolute bottom-1 right-2.5 font-pixel text-[11px] text-white mc-text-shadow">
                              {item.stackCount}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* TIER 2: GOLD SPONSORS (Medium Bays) */}
                  <div className="mb-2.5">
                    <div className="mb-1 flex items-center justify-between px-0.5">
                      <span className="font-pixel text-[10px] sm:text-[11px] text-[#7a4b00]">
                        ◆ TIER 2 · GOLD SPONSORS
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#404040]">MEDIUM BAYS</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {GOLD_SLOTS.map((item) => {
                        const isSelected = inspected.id === item.id
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSelectSlot(item)}
                            onMouseEnter={() => setInspected(item)}
                            className={`relative flex h-[58px] sm:h-[62px] items-center gap-3 bg-[#8b8b8b] px-4 py-1.5 text-left shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] transition-colors hover:bg-[#9c9c9c] cursor-pointer ${
                              isSelected ? 'outline-2 -outline-offset-2 outline-[#ffdd59]' : ''
                            }`}
                          >
                            <TierOreIcon tier="gold" />
                            <div className="min-w-0 pr-4">
                              <span className="block truncate font-pixel text-[10px] sm:text-[11px] text-white mc-text-shadow">
                                {item.shortLabel}
                              </span>
                              <span className="mt-0.5 block truncate font-mono text-[10px] text-[#fff1b8]">
                                SLOT OPEN
                              </span>
                            </div>
                            <span className="absolute bottom-1 right-2 font-pixel text-[10px] text-white mc-text-shadow">
                              {item.stackCount}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* TIER 3: COMMUNITY ALLIES (Compact Square Inventory Slots) */}
                  <div className="mb-2.5">
                    <div className="mb-1 flex items-center justify-between px-0.5">
                      <span className="font-pixel text-[10px] sm:text-[11px] text-[#3f3f3f]">
                        ◆ TIER 3 · COMMUNITY ALLIES
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#404040]">COMPACT SLOTS</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {IRON_SLOTS.map((item, idx) => {
                        const isSelected = inspected.id === item.id
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSelectSlot(item)}
                            onMouseEnter={() => setInspected(item)}
                            aria-label={item.name}
                            className={`relative flex h-[48px] flex-col items-center justify-center bg-[#8b8b8b] p-1 shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] transition-colors hover:bg-[#9c9c9c] cursor-pointer ${
                              isSelected ? 'outline-2 -outline-offset-2 outline-[#ffdd59]' : ''
                            }`}
                          >
                            <TierOreIcon tier="iron" index={idx} />
                            <span className="mt-0.5 font-pixel text-[7px] text-[#f3f4f6] mc-text-shadow">
                              {item.shortLabel}
                            </span>
                            <span className="absolute bottom-0.5 right-1.5 font-pixel text-[9px] text-white mc-text-shadow">
                              {item.stackCount}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Dark-Purple Minecraft Item Tooltip */}
                  <div className="rounded-sm border-2 border-[#5a1eb5] bg-[#10041e] px-3.5 py-2 shadow-[inset_0_0_14px_rgba(110,45,215,0.28)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-pixel text-xs" style={{ color: inspected.rarityColor }}>
                        {inspected.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-white/65">
                        {inspected.tierLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-4 text-white/85">{inspected.lore}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Xmas_Chest.gif Sprite: centered via GPU transform when closed, docks below card when open */}
          <motion.button
            type="button"
            onClick={toggleChest}
            animate={{ y: chestOpen ? 0 : -155 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            title={chestOpen ? 'Click to close sponsor chest' : 'Scroll down or click chest to open'}
            className="relative z-20 mt-2 flex flex-col items-center cursor-pointer focus-visible:outline-none will-change-transform"
          >
            <XmasChestSprite isOpen={chestOpen} />
            <motion.span
              animate={{ y: chestOpen ? 0 : 48 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1.5 inline-flex items-center gap-1.5 rounded border border-[#ffdd59]/45 bg-[#161e2e]/90 px-3.5 py-1 font-pixel text-[10px] sm:text-[11px] tracking-wider text-[#ffdd59] shadow-lg"
            >
              {!chestOpen && <ChevronDown className="size-3.5" />}
              {chestOpen ? 'LOOT UNPACKED · CLICK OR SCROLL TO CONTINUE' : 'SCROLL DOWN OR CLICK CHEST TO OPEN'}
            </motion.span>
          </motion.button>
        </div>
      </div>
    </section>
  )
}
