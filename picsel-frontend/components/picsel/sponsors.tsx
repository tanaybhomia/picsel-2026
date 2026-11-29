'use client'

import { motion } from 'framer-motion'
import { PackageOpen, Shield, Sparkles } from 'lucide-react'
import Image from 'next/image'

const CONFIRMED_PARTNERS: { name: string; tier: string; icon?: string; image?: string }[] = [
  { name: 'VESIT-MCA', tier: 'HOST INSTITUTION', icon: '🏛️' },
  { name: 'SPICE', tier: 'ORGANIZING PARTNER', image: '/picsel/spice-logo.png' },
]

const OPEN_SLOTS = Array.from({ length: 6 }, (_, index) => `slot-${index + 1}`)

export function Sponsors() {
  return (
    <section id="sponsors" className="relative overflow-hidden border-t-2 border-black bg-[#0d0f14] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-25" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded border border-[#ffdd59]/25 bg-black/40 px-3 py-1.5">
            <PackageOpen aria-hidden="true" className="size-4 text-[#ffdd59]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ffdd59]">
              Sponsor inventory · Sector 03
            </span>
          </span>
          <h2 className="font-pixel text-xl leading-relaxed text-white sm:text-3xl">PARTNERS & ALLIES</h2>
          <p className="mt-4 text-sm leading-6 text-white/65">
            The guilds helping build PICSEL. Confirmed supporters are shown here; sponsor reveals will be added when announced.
          </p>
        </header>

        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {CONFIRMED_PARTNERS.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="mc-panel flex min-h-36 flex-col items-center justify-center rounded-lg border-2 border-[#77c73a]/30 p-4 text-center"
            >
              <div className="mb-3 flex size-14 items-center justify-center rounded border border-white/10 bg-black/40">
                {partner.image ? (
                  <Image src={partner.image} alt="SPICE logo" width={52} height={52} className="size-12 rounded bg-white object-contain p-0.5" />
                ) : (
                  <span aria-hidden="true" className="text-3xl">{partner.icon ?? '✦'}</span>
                )}
              </div>
              <span className="font-pixel text-[10px] text-white">{partner.name}</span>
              <span className="mt-2 font-mono text-[9px] tracking-wider text-[#a7e875]">{partner.tier}</span>
            </motion.div>
          ))}

          {OPEN_SLOTS.map((slot, index) => (
            <motion.div
              key={slot}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: (index + 2) * 0.04 }}
              className="flex min-h-36 flex-col items-center justify-center rounded-lg border border-dashed border-white/15 bg-black/20 p-4 text-center"
            >
              <span className="mb-3 flex size-14 items-center justify-center rounded border border-dashed border-white/15 bg-black/30">
                <Sparkles aria-hidden="true" className="size-5 text-white/30" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/55">Sponsor loot slot</span>
              <span className="mt-2 font-mono text-[9px] text-white/35">Reveal coming soon</span>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center font-mono text-[10px] text-white/40">
          <Shield aria-hidden="true" className="size-3.5" />
          First sponsor not yet confirmed
        </p>
      </div>
    </section>
  )
}
