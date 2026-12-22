'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Feather,
  Heart,
  Home,
  Images,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { assetPath, COMMUNITY_URL, REGISTRATION_URL } from '@/lib/site'
import { sound } from '@/lib/sound'

const FIRST_WEEK_START = new Date('2026-11-01T00:00:00+05:30').getTime()
const FIRST_WEEK_END = new Date('2026-11-08T00:00:00+05:30').getTime()

const VILLAGE_TEAMS = [
  {
    id: 'spice-coordinators',
    houseName: 'Town Hall',
    teamName: 'Main SPICE Coordinators',
    accent: '#ffdd59',
    roofColor: '#7c4d26',
    wallColor: '#c49b63',
    badge: '🏛️',
    summary: 'Stewarding the PICSEL vision, schedules, and SPICE × VESIT-MCA coordination.',
    members: ['Bhumika Chandwani', 'Dhruv Goradia', 'Dhruv Shetty'],
  },
  {
    id: 'tech-team',
    houseName: 'Redstone Lab',
    teamName: 'Tech Team',
    accent: '#4dedf4',
    roofColor: '#8d2a22',
    wallColor: '#878b94',
    badge: '⚡',
    summary: 'Crafting the portal experience, interactive worlds, and technical judging tracks.',
    members: ['Raj Bansal', 'Rituja Dongre', 'Rushikesh Yadav'],
  },
  {
    id: 'creative-design',
    houseName: 'Artisan Workshop',
    teamName: 'Design & Creative',
    accent: '#a5ed75',
    roofColor: '#3f6e27',
    wallColor: '#d2b47c',
    badge: '🎨',
    summary: 'Shaping the pixel aesthetics, dimensional artwork, and visual storytelling.',
    members: ['Shounak Karandikar', 'Shruthi Shenoy', 'Shruti Mohanan'],
  },
  {
    id: 'operations-guild',
    houseName: 'Guild Outpost',
    teamName: 'Operations & Community',
    accent: '#d670ff',
    roofColor: '#4c2670',
    wallColor: '#9c7852',
    badge: '🛡️',
    summary: 'Welcoming teams, guiding guilds, and running campus logistics for 24 hours.',
    members: ['Siddhant Gorte', 'Suyash Valvaikar', 'Tanay Bhomia'],
  },
] as const

const GALLERY_FRAMES = [
  {
    src: assetPath('/picsel/clean-hub-portals.jpg'),
    alt: 'PICSEL Portal Sanctuary with Overworld, Nether, and The End gateways',
    title: 'The Portal Sanctuary',
    tag: 'Spawn Hub',
  },
  {
    src: assetPath('/picsel/clean-overworld.jpg'),
    alt: 'PICSEL World 1 — Overworld Cherry Blossom Grove with Sniffers',
    title: 'World 1 · Cherry Overworld',
    tag: 'Dimension I',
  },
  {
    src: assetPath('/picsel/clean-nether.jpg'),
    alt: 'PICSEL World 2 — The Nether fortress, lava lake, and portal terrace',
    title: 'World 2 · Nether Crucible',
    tag: 'Dimension II',
  },
  {
    src: assetPath('/picsel/clean-the-end.jpg'),
    alt: 'PICSEL World 3 — The End obsidian pillars and Ender Dragon',
    title: 'World 3 · The End Void',
    tag: 'Dimension III',
  },
  {
    src: assetPath('/picsel/scene-beach.jpg'),
    alt: 'Minecraft Sunset Beach campfire and wooden shore outpost',
    title: 'Sunset Campfire Coast',
    tag: '4K Biome',
  },
  {
    src: assetPath('/picsel/scene-fireplace.jpg'),
    alt: 'Cozy stone hearth fireplace with sleeping Minecraft fox',
    title: 'Guild Hearth & Library',
    tag: '4K Biome',
  },
  {
    src: assetPath('/picsel/scene-mangrove.jpg'),
    alt: 'Misty Mangrove Swamp lit by glowing violet froglights',
    title: 'Froglight Mangrove Swamp',
    tag: '4K Biome',
  },
  {
    src: assetPath('/picsel/scene-ocean.jpg'),
    alt: 'Sunlit Warm Ocean coral reef biome',
    title: 'Warm Ocean Coral Reef',
    tag: '4K Biome',
  },
  {
    src: assetPath('/picsel/scene-snow.jpg'),
    alt: 'Starlit snowy spruce hills with warm lanterns and signpost',
    title: 'Starlit Snowy Foothills',
    tag: '4K Biome',
  },
]

const ARCHIVE_LECTERNS = [
  {
    id: 'first-sponsor',
    label: 'Golden Lectern',
    title: 'Special Thanks · First Sponsor',
    accent: '#ffdd59',
    pages: [
      {
        heading: 'To Our First Sponsor',
        body: 'Reserved with gratitude for the very first guild partner stepping forward to back PICSEL 2026 and student builders at VESIT-MCA.',
        footer: 'Sponsor spotlight · Reveal coming soon',
      },
      {
        heading: 'Why It Matters',
        body: 'Your belief powers 24 hours of open building, late-night redstone debugging, mentorship, and student prototypes that outlive hackathon weekend.',
        footer: 'Quill Archive · Page 2 of 2',
      },
    ],
  },
  {
    id: 'organizers-note',
    label: 'Oak Lectern',
    title: 'VESIT-MCA × SPICE Chronicle',
    accent: '#a5ed75',
    pages: [
      {
        heading: 'Built by Students, for Builders',
        body: 'SPICE and VESIT-MCA crafted PICSEL so every team—whether first-time freshman coder or seasoned systems hacker—has a world to explore.',
        footer: 'Organizing Committee · Chembur, Mumbai',
      },
      {
        heading: 'Three Worlds, One Idea',
        body: 'From grounded Overworld tools to resilient Nether architectures and bold End frontiers, thank you for bringing your curiosity to campus.',
        footer: 'Quill Archive · Page 2 of 2',
      },
    ],
  },
  {
    id: 'community-wall',
    label: 'Amethyst Lectern',
    title: 'Wall of Love · Community Notes',
    accent: '#d670ff',
    pages: [
      {
        heading: 'Notes From the Realm',
        body: 'Community shout-outs, alumni messages, and hacker memories from November 2026 will be inscribed right here in the Quill Archive.',
        footer: 'Open for community messages soon',
      },
      {
        heading: 'Leave Your Mark',
        body: 'Join the community guild once registration opens to share what you are excited to craft at PICSEL 2026!',
        footer: 'Quill Archive · Page 2 of 2',
      },
    ],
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
    <section
      id="event-countdown"
      className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-20 sm:px-6 sm:pt-22 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center gap-4 rounded-xl border border-white/15 bg-[#222f45]/95 px-5 py-6 shadow-xl sm:flex-row sm:gap-10 sm:px-8 sm:py-7">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-[#77c73a]/40 bg-[#77c73a]/15">
            <CalendarDays aria-hidden="true" className="size-5 text-[#a7e875]" />
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#b4ee85]">The event window</p>
            <h2 className="mt-1 font-pixel text-sm leading-relaxed text-white sm:text-base">
              First week of November 2026
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-white/75">Exact event date to be announced · VESIT, Mumbai</p>
          </div>
        </div>

        <div
          className="flex items-center justify-center gap-3"
          aria-live="polite"
          aria-label="Countdown to the announced event week"
        >
          {weekIsUnderway ? (
            <span className="rounded border border-[#77c73a]/45 bg-[#77c73a]/15 px-4 py-2.5 font-mono text-sm text-[#b4ee85]">
              The event week is here
            </span>
          ) : (
            <>
              {[
                { label: 'Days', value: countdown?.days },
                { label: 'Hours', value: countdown?.hours },
                { label: 'Minutes', value: countdown?.minutes },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="min-w-[5rem] rounded border border-white/15 bg-[#151e2e]/85 px-3.5 py-2.5 text-center shadow-inner"
                >
                  <span className="block font-pixel text-lg sm:text-xl text-[#ffdd59]">
                    {value === undefined ? '--' : String(value).padStart(2, '0')}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-white/75">
                    {label}
                  </span>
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
  const [beaconLit, setBeaconLit] = useState(false)

  return (
    <section id="register" className="relative flex-1 flex flex-col justify-center overflow-hidden border-y border-white/15 bg-[#1b2922] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-25" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8">
        {/* Left: Beacon Pedestal Registration CTA */}
        <div className="relative rounded-2xl border-2 border-[#4dedf4]/40 bg-[#15202b]/85 p-6 shadow-2xl sm:p-8 overflow-hidden">
          {/* Animated Beacon Beam */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute right-8 top-0 bottom-0 w-10 -skew-x-6 transition-opacity duration-500 ${
              beaconLit ? 'opacity-65' : 'opacity-20'
            }`}
            style={{
              background: 'linear-gradient(180deg, rgba(77,237,244,0.85) 0%, rgba(77,237,244,0.12) 100%)',
              filter: 'blur(6px)',
            }}
          />

          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a7e875]">
            Activate the spawn beacon
          </p>
          <h2 className="mt-4 font-pixel text-xl leading-relaxed text-white sm:text-3xl">
            Build something that matters.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
            Power up the PICSEL beacon, lock in your squad, and get ready for 24 hours of building across three worlds.
            Official registration details will be shared as soon as sign-ups open.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onMouseEnter={() => setBeaconLit(true)}
              onMouseLeave={() => setBeaconLit(false)}
              onFocus={() => setBeaconLit(true)}
              onBlur={() => setBeaconLit(false)}
              onClick={() => {
                sound.playLevelUp()
                onOpenRegister()
              }}
              className="mc-btn-wood inline-flex items-center justify-center gap-2.5 rounded px-7 py-3.5 font-pixel text-xs uppercase tracking-wider cursor-pointer shadow-[0_0_24px_rgba(77,237,244,0.25)]"
            >
              <Sparkles aria-hidden="true" className="size-4 text-[#4dedf4]" />
              <span>Activate Beacon · Register</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>

            {/* Mini Pixel Beacon Block */}
            <div aria-hidden="true" className="hidden items-center gap-2 rounded border border-[#4dedf4]/30 bg-[#0b1922] px-3 py-2 sm:inline-flex">
              <span className="size-4 rounded-sm border border-[#9ef6fa] bg-[#4dedf4] shadow-[0_0_10px_#4dedf4]" />
              <span className="font-mono text-[10px] text-[#9ef6fa]">
                {beaconLit ? 'BEACON CHARGED!' : 'STATUS: READY'}
              </span>
            </div>
          </div>
          {!REGISTRATION_URL && <p className="mt-3 text-xs text-white/45">Official registration link coming soon.</p>}
        </div>

        {/* Right: Guild Banner — Join Group */}
        <div className="rounded-2xl border-2 border-[#ffdd59]/25 bg-black/45 p-6 shadow-xl sm:p-7">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded border border-[#ffdd59]/40 bg-[#ffdd59]/10">
              <Users aria-hidden="true" className="size-5 text-[#ffdd59]" />
            </span>
            <div>
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-[#ffdd59]">
                Guild Banner
              </span>
              <h3 className="font-pixel text-xs text-white">Find your party · Join group</h3>
            </div>
          </div>
          <p className="text-xs leading-6 text-white/70">
            Join the PICSEL adventurer community for team-finding, event updates, and the official Discord / WhatsApp
            invite once published.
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

function VillageHouseIllustration({
  roofColor,
  wallColor,
  accent,
  active,
}: {
  roofColor: string
  wallColor: string
  accent: string
  active: boolean
}) {
  return (
    <svg viewBox="0 0 96 84" aria-hidden="true" className="h-20 w-24 shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)]">
      {/* Ground grass base */}
      <rect x="6" y="72" width="84" height="8" fill="#5da433" />
      <rect x="6" y="76" width="84" height="4" fill="#683e1c" />
      {/* House Walls */}
      <rect x="16" y="36" width="64" height="36" fill={wallColor} stroke="#1d140c" strokeWidth="2" />
      {/* Timber Pillars */}
      <rect x="16" y="36" width="7" height="36" fill="#4f3219" />
      <rect x="73" y="36" width="7" height="36" fill="#4f3219" />
      {/* Stepped Minecraft Roof */}
      <path d="M8 38 L48 10 L88 38 Z" fill={roofColor} stroke="#1d140c" strokeWidth="2" />
      <rect x="12" y="34" width="72" height="5" fill={roofColor} stroke="#1d140c" strokeWidth="1.5" />
      {/* Oak Door */}
      <rect x="41" y="49" width="14" height="23" fill="#5e3a1d" stroke="#1d140c" strokeWidth="1.5" />
      <circle cx="52" cy="60" r="1.4" fill="#ffdd59" />
      {/* Windows (glow warmly when active/scrolled!) */}
      <rect
        x="26"
        y="46"
        width="10"
        height="10"
        fill={active ? accent : '#222733'}
        stroke="#1d140c"
        strokeWidth="1.5"
      />
      <rect
        x="60"
        y="46"
        width="10"
        height="10"
        fill={active ? accent : '#222733'}
        stroke="#1d140c"
        strokeWidth="1.5"
      />
      {/* Lantern */}
      {active && <circle cx="48" cy="43" r="3" fill={accent} />}
    </svg>
  )
}

export function MeetTheTeam() {
  const [selectedHouseId, setSelectedHouseId] = useState<string>(VILLAGE_TEAMS[0].id)
  const activeHouse = VILLAGE_TEAMS.find((team) => team.id === selectedHouseId) ?? VILLAGE_TEAMS[0]

  return (
    <section id="team" className="relative flex-1 flex flex-col justify-center overflow-hidden border-t border-white/15 bg-[#182232] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(119,199,58,0.14),transparent_60%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded border border-[#77c73a]/30 bg-black/50 px-3 py-1.5">
            <Home aria-hidden="true" className="size-4 text-[#a7e875]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a7e875]">
              The PICSEL Village · Crew Houses
            </span>
          </span>
          <h2 className="mt-2 font-pixel text-xl leading-relaxed text-white sm:text-3xl">MEET THE TEAM</h2>
          <p className="mt-3 text-sm leading-6 text-white/65">
            Explore the village houses as you scroll, or hover and click any house to inspect each team bringing PICSEL
            to life.
          </p>
        </header>

        {/* Interactive Village Houses Grid */}
        <div className="relative rounded-2xl border-2 border-[#4f361a] bg-[#1e2920]/90 p-5 shadow-2xl sm:p-8">
          {/* Cobblestone Village Path Line (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-1/2 hidden h-3 -translate-y-1/2 rounded-full border border-black/40 bg-[#4c4d52]/35 lg:block"
          />

          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VILLAGE_TEAMS.map((house, index) => {
              const isSelected = house.id === selectedHouseId
              return (
                <motion.button
                  key={house.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  onMouseEnter={() => setSelectedHouseId(house.id)}
                  onClick={() => {
                    sound.playClick()
                    setSelectedHouseId(house.id)
                  }}
                  aria-pressed={isSelected}
                  className={`group relative flex flex-col items-center rounded-xl border-2 p-5 text-center transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1a2218] shadow-[0_0_28px_rgba(119,199,58,0.18)]'
                      : 'border-white/10 bg-black/45 hover:border-white/25 hover:bg-black/65'
                  }`}
                  style={isSelected ? { borderColor: house.accent } : undefined}
                >
                  <VillageHouseIllustration
                    roofColor={house.roofColor}
                    wallColor={house.wallColor}
                    accent={house.accent}
                    active={isSelected}
                  />

                  <span
                    className="mt-3 rounded px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider"
                    style={{
                      color: house.accent,
                      backgroundColor: `${house.accent}1a`,
                      border: `1px solid ${house.accent}44`,
                    }}
                  >
                    {house.houseName}
                  </span>

                  <h3 className="mt-2 font-pixel text-[11px] leading-snug text-white">
                    {house.teamName}
                  </h3>

                  <ul className="mt-3 w-full space-y-1 border-t border-white/10 pt-3">
                    {house.members.map((member) => (
                      <li key={member} className="text-xs font-medium text-white/85">
                        {member}
                      </li>
                    ))}
                  </ul>
                </motion.button>
              )
            })}
          </div>

          {/* Active House Spotlight Footer */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-white/15 bg-black/55 p-4 sm:flex-row sm:items-center sm:p-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: activeHouse.accent }}>
                {activeHouse.badge} {activeHouse.houseName} · {activeHouse.teamName}
              </span>
              <p className="mt-1 text-xs leading-5 text-white/75 sm:text-sm">{activeHouse.summary}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {activeHouse.members.map((member) => (
                <span
                  key={member}
                  className="rounded border border-white/15 bg-[#151922] px-3 py-1 font-mono text-xs text-white"
                >
                  {member}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function EventGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const activePhoto = lightboxIndex !== null ? GALLERY_FRAMES[lightboxIndex] : null

  return (
    <section id="gallery" className="relative flex-1 flex flex-col justify-center border-t border-white/15 bg-[#1c2638] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <Images aria-hidden="true" className="mx-auto size-5 text-[#ffdd59]" />
          <h2 className="mt-4 font-pixel text-xl leading-relaxed text-white sm:text-2xl">GALLERY</h2>
          <p className="mt-3 text-sm leading-6 text-white/65">
            Framed artwork from the three worlds of PICSEL. Event-day snapshots arrive in November 2026.
          </p>
        </header>

        {/* Minecraft Oak Item-Frame Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_FRAMES.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => {
                sound.playClick()
                setLightboxIndex(index)
              }}
              className="group relative overflow-hidden rounded-xl border-4 border-[#5a391b] bg-[#8f5d32] p-2.5 text-left shadow-[inset_2px_2px_0_#b9834d,0_12px_28px_rgba(0,0,0,0.6)] transition-colors hover:border-[#ffdd59]/80 cursor-pointer"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded border-2 border-[#3a220e] bg-[#0b0d13]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute left-2.5 top-2.5 rounded border border-white/20 bg-black/75 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#ffdd59]">
                  {photo.tag}
                </span>
                <span className="absolute bottom-2.5 left-3 right-3 font-pixel text-[10px] text-white drop-shadow">
                  {photo.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <div
            className="fixed inset-0 z-[130] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setLightboxIndex(null)
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.title}
              className="relative w-full max-w-4xl rounded-xl border-4 border-[#5a391b] bg-[#1a140e] p-3 shadow-2xl sm:p-5"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery preview"
                className="absolute right-4 top-4 z-10 rounded border border-white/25 bg-black/80 p-2 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="size-4" />
              </button>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-black">
                <Image src={activePhoto.src} alt={activePhoto.alt} fill className="object-contain" />
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-pixel text-xs text-[#ffdd59]">{activePhoto.title}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/55">{activePhoto.tag}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

export function WallOfLove() {
  const [lecternIndex, setLecternIndex] = useState(0)
  const [pageIndex, setPageIndex] = useState(0)
  const activeLectern = ARCHIVE_LECTERNS[lecternIndex]
  const activePage = activeLectern.pages[pageIndex] ?? activeLectern.pages[0]

  const selectLectern = (idx: number) => {
    sound.playClick()
    setLecternIndex(idx)
    setPageIndex(0)
  }

  return (
    <section
      id="wall-of-love"
      className="relative flex-1 flex flex-col justify-center overflow-hidden border-t border-white/15 bg-[#241a13] py-20 sm:py-24"
    >
      {/* Warm Library Bookshelf Backdrop Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #4b2d14 0px, #4b2d14 14px, #1e1208 14px, #1e1208 18px, #8c2d2d 18px, #8c2d2d 28px, #2b5a8a 28px, #2b5a8a 38px, #3b6e2c 38px, #3b6e2c 48px, #1e1208 48px, #1e1208 54px)',
          backgroundSize: '54px 120px',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#172030] via-[#241a12]/80 to-[#141a24]" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded border border-[#ffdd59]/35 bg-black/55 px-3.5 py-1.5">
            <Feather aria-hidden="true" className="size-4 text-[#ffdd59]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ffdd59]">
              The Quill Archive · Wall of Love
            </span>
          </span>
          <h2 className="font-pixel text-xl leading-relaxed text-white sm:text-3xl">
            SPECIAL THANKS &amp; WALL OF LOVE
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/70">
            Open a Book &amp; Quill on the library lecterns to read special sponsor thank-yous and notes from the
            PICSEL community.
          </p>
        </header>

        {/* Lectern Selector Row */}
        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          {ARCHIVE_LECTERNS.map((lectern, idx) => {
            const isActive = idx === lecternIndex
            return (
              <button
                key={lectern.id}
                type="button"
                onClick={() => selectLectern(idx)}
                className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#25190e] shadow-[0_0_24px_rgba(255,221,89,0.16)]'
                    : 'border-[#4a311a] bg-black/45 hover:border-[#855a31]'
                }`}
                style={isActive ? { borderColor: lectern.accent } : undefined}
              >
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-lg border border-black bg-[#3b2511]"
                  style={{ color: lectern.accent }}
                >
                  <BookOpen className="size-5" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[9px] uppercase tracking-wider" style={{ color: lectern.accent }}>
                    {lectern.label}
                  </span>
                  <span className="mt-0.5 block truncate font-pixel text-[10px] text-white">{lectern.title}</span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Open Minecraft Book & Quill Parchment Viewer */}
        <div className="mx-auto max-w-2xl rounded-2xl border-4 border-[#4d2f14] bg-[#ecd6a8] p-6 text-[#2d1c0c] shadow-[inset_0_0_32px_rgba(139,94,43,0.35),0_20px_50px_rgba(0,0,0,0.75)] sm:p-9">
          <div className="mb-4 flex items-center justify-between border-b-2 border-[#b99963] pb-3">
            <div className="flex items-center gap-2">
              <Heart aria-hidden="true" className="size-4 text-[#b42c3c] fill-[#b42c3c]" />
              <span className="font-pixel text-[10px] uppercase tracking-wider text-[#5b3818]">
                {activeLectern.title}
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#6b4825]">
              Page {pageIndex + 1} of {activeLectern.pages.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeLectern.id}-${pageIndex}`}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="min-h-[140px]"
            >
              <h3 className="font-pixel text-sm leading-relaxed text-[#2d1c0c] sm:text-base">
                {activePage.heading}
              </h3>
              <p className="mt-4 font-sans text-sm leading-7 text-[#3f2914] sm:text-base">{activePage.body}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between border-t-2 border-[#b99963] pt-4">
            <span className="font-mono text-[10px] text-[#6b4825]">{activePage.footer}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={pageIndex === 0}
                onClick={() => {
                  sound.playClick()
                  setPageIndex((p) => Math.max(0, p - 1))
                }}
                aria-label="Previous book page"
                className="inline-flex items-center gap-1 rounded border-2 border-[#5c391b] bg-[#d4b67c] px-2.5 py-1 font-pixel text-[9px] text-[#2d1c0c] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="size-3.5" />
                Prev
              </button>
              <button
                type="button"
                disabled={pageIndex >= activeLectern.pages.length - 1}
                onClick={() => {
                  sound.playClick()
                  setPageIndex((p) => Math.min(activeLectern.pages.length - 1, p + 1))
                }}
                aria-label="Next book page"
                className="inline-flex items-center gap-1 rounded border-2 border-[#5c391b] bg-[#d4b67c] px-2.5 py-1 font-pixel text-[9px] text-[#2d1c0c] disabled:opacity-40 cursor-pointer"
              >
                Next
                <ChevronRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
