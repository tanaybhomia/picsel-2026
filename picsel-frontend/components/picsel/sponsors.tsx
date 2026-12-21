'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Backpack, PackageOpen, Shield, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { assetPath } from '@/lib/site'
import { sound } from '@/lib/sound'

interface InventorySlotItem {
  id: string
  name: string
  tier: string
  rarity: string
  rarityColor: string
  lore: string
  confirmed: boolean
  icon?: string
  image?: string
}

const INVENTORY_SLOTS: InventorySlotItem[] = [
  {
    id: 'vesit-mca',
    name: 'VESIT-MCA',
    tier: 'Host Institution',
    rarity: 'LEGENDARY GUILD',
    rarityColor: '#ffaa00',
    lore: "Department of MCA at Vivekanand Education Society's Institute of Technology, Chembur.",
    confirmed: true,
    icon: '🏛️',
  },
  {
    id: 'spice',
    name: 'SPICE',
    tier: 'Organizing Partner',
    rarity: 'EPIC ALLY',
    rarityColor: '#d670ff',
    lore: "Students' Personality, Intellect and Creativity Enhancement committee.",
    confirmed: true,
    image: assetPath('/picsel/spice-logo.png'),
  },
  ...Array.from({ length: 10 }, (_, index) => ({
    id: `loot-slot-${index + 1}`,
    name: `Sponsor Loot Slot #${index + 1}`,
    tier: 'Mystery Chest Item',
    rarity: 'UNOPENED',
    rarityColor: '#9ca6ba',
    lore: 'Reserved in the guild chest. Official sponsor reveal coming soon.',
    confirmed: false,
  })),
]

export function Sponsors() {
  const [viewMode, setViewMode] = useState<'chest' | 'bundle'>('chest')
  const [inspected, setInspected] = useState<InventorySlotItem>(INVENTORY_SLOTS[0])

  const handleSelectSlot = (item: InventorySlotItem) => {
    sound.playClick()
    setInspected(item)
  }

  return (
    <section id="sponsors" className="relative overflow-hidden border-t-2 border-black bg-[#0d0f14] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-25" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded border border-[#ffdd59]/25 bg-black/40 px-3 py-1.5">
            <PackageOpen aria-hidden="true" className="size-4 text-[#ffdd59]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ffdd59]">
              Sponsor inventory · Sector 03
            </span>
          </span>
          <h2 className="font-pixel text-xl leading-relaxed text-white sm:text-3xl">PARTNERS &amp; ALLIES</h2>
          <p className="mt-4 text-sm leading-6 text-white/65">
            Open the Guild Chest or inspect the Adventurer&apos;s Bundle. Confirmed partners are equipped; sponsor reveals
            will fill the remaining slots as announced.
          </p>

          {/* Inventory / Bundle Bag View Switcher */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-lg border-2 border-black bg-[#151922] p-1.5 shadow-lg">
            <button
              type="button"
              onClick={() => {
                sound.playClick()
                setViewMode('chest')
              }}
              className={`inline-flex items-center gap-2 rounded px-4 py-2 font-pixel text-[10px] uppercase tracking-wider transition cursor-pointer ${
                viewMode === 'chest'
                  ? 'mc-btn-wood text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              <PackageOpen aria-hidden="true" className="size-3.5" />
              Guild Chest
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick()
                setViewMode('bundle')
              }}
              className={`inline-flex items-center gap-2 rounded px-4 py-2 font-pixel text-[10px] uppercase tracking-wider transition cursor-pointer ${
                viewMode === 'bundle'
                  ? 'mc-btn-wood text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              <Backpack aria-hidden="true" className="size-3.5" />
              Adventurer&apos;s Bag
            </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {viewMode === 'chest' ? (
            <motion.div
              key="chest-gui"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mx-auto max-w-4xl rounded-xl border-4 border-[#0e1015] bg-[#2a2f3c] p-4 shadow-[inset_3px_3px_0_#596278,inset_-3px_-3px_0_#14171f,0_20px_50px_rgba(0,0,0,0.75)] sm:p-6"
            >
              {/* Chest Title & Capacity Bar */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-black/40 pb-3">
                <span className="font-pixel text-xs text-white mc-text-shadow">GUILD ALLIANCE CHEST</span>
                <span className="font-mono text-[11px] text-[#a7e875]">
                  2 / {INVENTORY_SLOTS.length} SLOTS EQUIPPED
                </span>
              </div>

              {/* Inventory Slot Grid */}
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6 sm:gap-3">
                {INVENTORY_SLOTS.map((item) => {
                  const isSelected = inspected.id === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectSlot(item)}
                      onMouseEnter={() => setInspected(item)}
                      aria-label={item.name}
                      className={`group relative flex aspect-square flex-col items-center justify-center rounded border-2 p-2 transition-all cursor-pointer ${
                        item.confirmed
                          ? 'bg-[#192120] border-[#77c73a]/60 shadow-[inset_2px_2px_0_#0b0e0d,0_0_16px_rgba(119,199,58,0.2)]'
                          : 'mc-slot hover:border-white/40'
                      } ${isSelected ? 'ring-2 ring-[#ffdd59] scale-[1.03]' : ''}`}
                    >
                      {item.confirmed && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded bg-gradient-to-tr from-[#77c73a]/10 via-transparent to-[#ffdd59]/10"
                        />
                      )}
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={52}
                          height={52}
                          className="size-11 rounded bg-white object-contain p-0.5 sm:size-12"
                        />
                      ) : item.icon ? (
                        <span aria-hidden="true" className="text-3xl sm:text-4xl">
                          {item.icon}
                        </span>
                      ) : (
                        <Sparkles aria-hidden="true" className="size-5 text-white/25 group-hover:text-white/50" />
                      )}
                      <span className="mt-1.5 max-w-full truncate font-pixel text-[8px] text-white/85">
                        {item.confirmed ? item.name : 'LOCKED'}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Minecraft Item Tooltip Inspector Bar */}
              <div className="mt-5 rounded-lg border-2 border-[#4f1b9c] bg-[#10061c]/95 p-4 shadow-[inset_0_0_16px_rgba(125,53,224,0.25)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-pixel text-xs sm:text-sm" style={{ color: inspected.rarityColor }}>
                      {inspected.name}
                    </span>
                    <span className="ml-3 font-mono text-[10px] uppercase tracking-wider text-white/55">
                      {inspected.tier}
                    </span>
                  </div>
                  <span
                    className="rounded border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider"
                    style={{
                      color: inspected.rarityColor,
                      borderColor: `${inspected.rarityColor}55`,
                    }}
                  >
                    {inspected.rarity}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-5 text-white/75">{inspected.lore}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="bundle-bag"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mx-auto max-w-3xl rounded-2xl border-4 border-[#3a200d] bg-[#6d401e] p-5 shadow-[inset_3px_3px_0_#9b6336,inset_-3px_-3px_0_#43250e,0_20px_50px_rgba(0,0,0,0.75)] sm:p-7"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#3a200d] pb-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-lg border-2 border-[#3a200d] bg-[#4b2a12] text-2xl shadow-inner">
                    🎒
                  </span>
                  <div>
                    <h3 className="font-pixel text-xs text-white mc-text-shadow sm:text-sm">ADVENTURER&apos;S BUNDLE</h3>
                    <p className="mt-1 font-mono text-[10px] text-[#ffe1a6]">
                      Packed allies &amp; upcoming sponsor gear
                    </p>
                  </div>
                </div>
                <div className="w-full sm:w-40">
                  <div className="mb-1 flex justify-between font-mono text-[9px] text-[#ffe1a6]">
                    <span>Fullness</span>
                    <span>2 / 12</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-sm border border-black bg-[#261408]">
                    <div className="h-full w-1/6 bg-[#4dedf4] shadow-[0_0_8px_#4dedf4]" />
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {INVENTORY_SLOTS.slice(0, 2).map((partner) => (
                  <div
                    key={partner.id}
                    className="flex items-center gap-4 rounded-xl border-2 border-[#3a200d] bg-[#22150c]/90 p-4 shadow-inner"
                  >
                    <div className="flex size-14 shrink-0 items-center justify-center rounded border border-white/15 bg-black/40">
                      {partner.image ? (
                        <Image
                          src={partner.image}
                          alt={partner.name}
                          width={48}
                          height={48}
                          className="size-11 rounded bg-white object-contain p-0.5"
                        />
                      ) : (
                        <span aria-hidden="true" className="text-3xl">
                          {partner.icon}
                        </span>
                      )}
                    </div>
                    <div>
                      <span className="font-pixel text-xs text-white">{partner.name}</span>
                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-[#a7e875]">
                        {partner.tier}
                      </span>
                      <p className="mt-1 text-[11px] leading-4 text-white/70">{partner.lore}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border-2 border-dashed border-[#d9a47c]/40 bg-[#26150b]/75 p-4 text-center">
                <p className="font-pixel text-[10px] text-[#ffdd59]">+ 10 SPONSOR LOOT SLOTS RESERVED</p>
                <p className="mt-1.5 text-xs text-white/70">
                  Upcoming sponsor badges, perks, and partner reveals will drop right into this bundle.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-8 flex items-center justify-center gap-2 text-center font-mono text-[10px] text-white/40">
          <Shield aria-hidden="true" className="size-3.5" />
          First sponsor not yet confirmed
        </p>
      </div>
    </section>
  )
}
