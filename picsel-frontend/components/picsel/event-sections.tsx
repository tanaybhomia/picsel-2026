'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays, Heart, Images, Users } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { COMMUNITY_URL, REGISTRATION_URL } from '@/lib/site'

const FIRST_WEEK_START = new Date('2026-11-01T00:00:00+05:30').getTime()
const FIRST_WEEK_END = new Date('2026-11-08T00:00:00+05:30').getTime()

const TEAM_NAMES = [
  'Bhumika Chandwani',
  'Dhruv Goradia',
  'Dhruv Shetty',
  'Raj Bansal',
  'Rituja Dongre',
  'Rushikesh Yadav',
  'Shounak Karandikar',
  'Shruthi Shenoy',
  'Shruti Mohanan',
  'Siddhant Gorte',
  'Suyash Valvaikar',
  'Tanay Bhomia',
]

const GALLERY = [
  {
    src: '/picsel/picsel-floating-island.jpg',
    alt: 'The PICSEL floating island logo',
    title: 'PICSEL',
  },
]

function getCountdown(target: number, now: number) {
  const totalSeconds = Math.max(0, Math.floor((target - now) / 1000))
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
  }
}

export function EventCountdown() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const update = () => setNow(Date.now())
    update()
    const interval = window.setInterval(update, 60_000)
    return () => window.clearInterval(interval)
  }, [])

  const countdown = now === null ? null : getCountdown(FIRST_WEEK_START, now)
  const weekIsUnderway = now !== null && now >= FIRST_WEEK_START && now < FIRST_WEEK_END

  return (
    <section id="event-countdown" className="relative border-y border-white/10 bg-[#0b0e14] py-10 sm:py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-[#77c73a]/35 bg-[#77c73a]/10">
            <CalendarDays aria-hidden="true" className="size-5 text-[#a7e875]" />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a7e875]">The event window</p>
            <h2 className="mt-1 font-pixel text-xs leading-relaxed text-white sm:text-sm">
              First week of November 2026
            </h2>
            <p className="mt-1 text-xs text-white/55">Exact event date to be announced · VESIT, Mumbai</p>
          </div>
        </div>

        <div className="flex items-center gap-2" aria-live="polite" aria-label="Countdown to the announced event week">
          {weekIsUnderway ? (
            <span className="rounded border border-[#77c73a]/40 bg-[#77c73a]/10 px-4 py-3 font-mono text-sm text-[#b4ee85]">
              The event week is here
            </span>
          ) : (
            <>
              {[
                { label: 'Days', value: countdown?.days },
                { label: 'Hours', value: countdown?.hours },
                { label: 'Minutes', value: countdown?.minutes },
              ].map(({ label, value }) => (
                <div key={label} className="min-w-[4.5rem] rounded border border-white/10 bg-black/30 px-3 py-2 text-center">
                  <span className="block font-pixel text-base text-[#ffdd59]">{value === undefined ? '--' : String(value).padStart(2, '0')}</span>
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-wider text-white/50">{label}</span>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

interface AdventureCalloutProps {
  onOpenRegister: () => void
}

export function AdventureCallout({ onOpenRegister }: AdventureCalloutProps) {
  return (
    <section id="register" className="relative overflow-hidden border-y border-white/10 bg-[#11150f] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-20" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a7e875]">Your next quest awaits</p>
          <h2 className="mt-4 font-pixel text-xl leading-relaxed text-white sm:text-3xl">
            Build something that matters.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
            Bring your curiosity, find your party, and get ready for 24 hours of building across three worlds.
            Event details and official sign-up links will be shared as they are confirmed.
          </p>
          <button
            type="button"
            onClick={onOpenRegister}
            className="mc-btn-wood mt-7 inline-flex items-center justify-center gap-2 rounded px-6 py-3 font-pixel text-[10px] uppercase tracking-wider"
          >
            Register
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
          {!REGISTRATION_URL && <p className="mt-3 text-xs text-white/45">Official registration link coming soon.</p>}
        </div>

        <div className="rounded-xl border border-white/10 bg-black/35 p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-3">
            <Users aria-hidden="true" className="size-5 text-[#ffdd59]" />
            <h3 className="font-pixel text-xs text-white">Find your party</h3>
          </div>
          <p className="text-xs leading-6 text-white/65">
            Join the PICSEL community for team-finding, event updates, and the official invite when it is ready.
          </p>
          {COMMUNITY_URL ? (
            <a
              href={COMMUNITY_URL}
              target="_blank"
              rel="noreferrer"
              className="mc-btn-stone mt-5 inline-flex items-center gap-2 rounded px-4 py-2.5 font-pixel text-[10px] uppercase tracking-wider"
            >
              Join group
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </a>
          ) : (
            <>
              <button
                type="button"
                disabled
                className="mc-btn-stone mt-5 inline-flex cursor-not-allowed items-center gap-2 rounded px-4 py-2.5 font-pixel text-[10px] uppercase tracking-wider opacity-60"
              >
                Join group · invite soon
              </button>
              <p className="mt-2 text-[11px] text-white/45">The official community link has not been published yet.</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export function MeetTheTeam() {
  return (
    <section id="team" className="relative border-t border-white/10 bg-[#0a0c11] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <Users aria-hidden="true" className="mx-auto size-5 text-[#a7e875]" />
          <h2 className="mt-4 font-pixel text-xl leading-relaxed text-white sm:text-2xl">Meet the team</h2>
          <p className="mt-3 text-sm leading-6 text-white/65">The people bringing the PICSEL world to life.</p>
        </header>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {TEAM_NAMES.map((name, index) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.035, 0.3) }}
              className="mc-panel flex min-h-20 items-center gap-3 rounded-lg border border-white/10 px-4 py-4"
            >
              <span aria-hidden="true" className="size-3 shrink-0 border-2 border-[#77c73a] bg-[#77c73a]/20" />
              <span className="text-sm font-medium text-white/90">{name}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function EventGallery() {
  return (
    <section id="gallery" className="relative border-t border-white/10 bg-[#0d1016] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <Images aria-hidden="true" className="mx-auto size-5 text-[#ffdd59]" />
          <h2 className="mt-4 font-pixel text-xl leading-relaxed text-white sm:text-2xl">Gallery</h2>
          <p className="mt-3 text-sm leading-6 text-white/65">The PICSEL floating island.</p>
        </header>
        <div className="flex justify-center px-4">
          {GALLERY.map((photo) => (
            <figure
              key={photo.src}
              className="group relative aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-lg border border-white/10 bg-[#151922]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 900px"
                className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <figcaption className="absolute inset-x-3 bottom-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-white drop-shadow-lg sm:inset-x-4 sm:bottom-4 sm:text-xs">
                {photo.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function WallOfLove() {
  return (
    <section id="wall-of-love" className="relative border-t border-white/10 bg-[#090b10] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Heart aria-hidden="true" className="mx-auto size-5 text-[#ff8b9a]" />
        <h2 className="mt-4 font-pixel text-xl leading-relaxed text-white sm:text-2xl">Wall of love</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/65">
          This wall is being built. Community messages and a special first-sponsor thank-you will appear here once
          they are ready to share.
        </p>
        <div className="mt-8 inline-flex items-center gap-3 rounded-lg border border-dashed border-[#ffdd59]/35 bg-[#ffdd59]/[0.05] px-5 py-4 text-left">
          <Heart aria-hidden="true" className="size-4 shrink-0 text-[#ffdd59]" />
          <span className="font-mono text-xs text-white/65">First sponsor shout-out · coming soon</span>
        </div>
      </div>
    </section>
  )
}
