"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Heart,
  Home,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { assetPath, COMMUNITY_URL, REGISTRATION_URL } from "@/lib/site";
import { sound } from "@/lib/sound";
import { DimensionParticles } from "./particles";

const FIRST_WEEK_START = new Date("2026-11-01T00:00:00+05:30").getTime();
const FIRST_WEEK_END = new Date("2026-11-08T00:00:00+05:30").getTime();

interface CouncilOfficer {
  name: string;
  role: string;
}

interface VillageHouse {
  id: string;
  kind: "council" | "team";
  houseName: string;
  teamName: string;
  roleTag: string;
  accent: string;
  summary: string;
  lead?: CouncilOfficer;
  members: string[];
  seniorCouncil?: CouncilOfficer[];
  fyCount?: number;
  box: { left: string; top: string; width: string; height: string };
  lights: ReadonlyArray<{ left: string; top: string; size: string; color: string }>;
  cardClass: string;
}

const VILLAGE_TEAMS: VillageHouse[] = [
  {
    id: "spice-council",
    kind: "council",
    houseName: "Council Hall",
    teamName: "SPICE Council",
    roleTag: "6 Senior · 6 First Year",
    accent: "#ffdd59",
    summary:
      "The steering council overseeing PICSEL, led by the Senior Council & First Year Representatives.",
    seniorCouncil: [
      { name: "Bhumika Chandwani", role: "SPICE President" },
      { name: "Shruti Mohanan", role: "Vice President" },
      { name: "Siddhant Ghorte", role: "Treasurer" },
      { name: "Tanay Bhomia", role: "Editor" },
      { name: "Dhruv Garodia", role: "Editor" },
      { name: "Rushikesh", role: "Editor" },
    ],
    fyCount: 6,
    members: [],
    box: { left: "37%", top: "20%", width: "22%", height: "35%" },
    lights: [
      { left: "66%", top: "76%", size: "w-24 h-20", color: "#ffd54f" },
      { left: "48%", top: "62%", size: "w-20 h-18", color: "#ffb74d" },
      { left: "56%", top: "40%", size: "w-22 h-18", color: "#ffe082" },
    ],
    cardClass: "left-[86%] top-[6%]",
  },
  {
    id: "marketing-publicity",
    kind: "team",
    houseName: "Marketing & Social Media",
    teamName: "Marketing & Social Media",
    roleTag: "Publicity House",
    accent: "#ff8a4c",
    summary:
      "Driving campus outreach, announcements, social media campaigns, and builder onboarding.",
    lead: { name: "Rushikesh", role: "Team Lead · Editor" },
    members: ["Marketing Crew #1", "Marketing Crew #2", "Marketing Crew #3"],
    box: { left: "22%", top: "14%", width: "16%", height: "25%" },
    lights: [
      { left: "56%", top: "66%", size: "w-20 h-16", color: "#ff9e5e" },
      { left: "34%", top: "68%", size: "w-16 h-16", color: "#ffdd59" },
    ],
    cardClass: "left-[96%] top-[8%]",
  },
  {
    id: "technical-group",
    kind: "team",
    houseName: "Technical Group",
    teamName: "Technical Group",
    roleTag: "Redstone Lab",
    accent: "#4dedf4",
    summary:
      "Building the PICSEL web realm, track systems, developer tooling, and tech support.",
    lead: { name: "Dhruv Garodia", role: "Team Lead · Editor" },
    members: ["Tech Crew #1", "Tech Crew #2", "Tech Crew #3"],
    box: { left: "60%", top: "14%", width: "18%", height: "25%" },
    lights: [
      { left: "16%", top: "62%", size: "w-16 h-16", color: "#4dedf4" },
      { left: "60%", top: "62%", size: "w-16 h-16", color: "#4dedf4" },
    ],
    cardClass: "right-[96%] top-[8%]",
  },
  {
    id: "creatives",
    kind: "team",
    houseName: "Creatives",
    teamName: "Creatives",
    roleTag: "Artisan Studio",
    accent: "#a5ed75",
    summary:
      "Crafting visual storytelling, pixel art motifs, stage reels, and event branding.",
    lead: { name: "Tanay Bhomia", role: "Team Lead · Editor" },
    members: ["Creatives Crew #1", "Creatives Crew #2", "Creatives Crew #3"],
    box: { left: "14%", top: "43%", width: "19%", height: "27%" },
    lights: [
      { left: "64%", top: "68%", size: "w-20 h-18", color: "#a5ed75" },
      { left: "38%", top: "68%", size: "w-16 h-16", color: "#ffe082" },
    ],
    cardClass: "left-[94%] bottom-[8%]",
  },
  {
    id: "logistics-venue",
    kind: "team",
    houseName: "Logistics & Venue",
    teamName: "Logistics & Venue Management",
    roleTag: "Quartermaster Barn",
    accent: "#f59e0b",
    summary:
      "Managing campus labs, power, check-in desks, meals, and 24-hour venue flow.",
    lead: { name: "Siddhant Ghorte", role: "Team Lead · Treasurer" },
    members: ["Logistics Crew #1", "Logistics Crew #2", "Logistics Crew #3"],
    box: { left: "39%", top: "59%", width: "19%", height: "30%" },
    lights: [
      { left: "60%", top: "70%", size: "w-20 h-18", color: "#ffb74d" },
      { left: "38%", top: "72%", size: "w-16 h-16", color: "#ffdd59" },
    ],
    cardClass: "left-[96%] bottom-[6%]",
  },
  {
    id: "sponsorship-outreach",
    kind: "team",
    houseName: "Sponsors & Outreach",
    teamName: "Sponsors & Outreach",
    roleTag: "Guild Tower",
    accent: "#d670ff",
    summary:
      "Partnering with tech sponsors, industry mentors, and external developer communities.",
    lead: { name: "Shruti Mohanan", role: "Team Head · Vice President" },
    members: ["Outreach Crew #1", "Outreach Crew #2", "Outreach Crew #3"],
    box: { left: "74%", top: "24%", width: "15%", height: "47%" },
    lights: [
      { left: "50%", top: "48%", size: "w-20 h-20", color: "#d670ff" },
      { left: "46%", top: "76%", size: "w-16 h-16", color: "#ffaa44" },
    ],
    cardClass: "right-[96%] top-[18%]",
  },
];

interface GalleryFrame {
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: "preparation" | "event";
  tag: string;
  accent: string;
}

const GALLERY_FRAMES: GalleryFrame[] = [
  {
    src: assetPath("/picsel/clean-hub-portals.jpg"),
    alt: "PICSEL preparation — world-building and theme blueprints",
    title: "World Blueprints",
    caption: "Preparation slot #1 · Drop behind-the-scenes planning & blueprint photos here.",
    category: "preparation",
    tag: "PREPARATION",
    accent: "#a5ed75",
  },
  {
    src: assetPath("/picsel/clean-overworld.jpg"),
    alt: "PICSEL preparation — SPICE council sync and problem track curation",
    title: "Council Strategy",
    caption: "Preparation slot #2 · Drop council meetings, dry runs & track setup shots here.",
    category: "preparation",
    tag: "PREPARATION",
    accent: "#a5ed75",
  },
  {
    src: assetPath("/picsel/scene-fireplace.jpg"),
    alt: "PICSEL preparation — stage backdrops, kits, and goodies crafting",
    title: "Loot & Stage Craft",
    caption: "Preparation slot #3 · Drop swag packing, posters & stage craft photos here.",
    category: "preparation",
    tag: "PREPARATION",
    accent: "#a5ed75",
  },
  {
    src: assetPath("/picsel/scene-snow.jpg"),
    alt: "PICSEL preparation — VESIT campus setup and technical checks",
    title: "Campus Prep Night",
    caption: "Preparation slot #4 · Drop venue setup, redstone wiring & rehearsal snapshots here.",
    category: "preparation",
    tag: "PREPARATION",
    accent: "#a5ed75",
  },
  {
    src: assetPath("/picsel/clean-nether.jpg"),
    alt: "PICSEL event day — opening ceremony and problem release",
    title: "Opening Ceremony",
    caption: "Event slot #1 · Live snapshots from the November 2026 opening spawn ceremony.",
    category: "event",
    tag: "EVENT DAY",
    accent: "#ffdd59",
  },
  {
    src: assetPath("/picsel/scene-mangrove.jpg"),
    alt: "PICSEL event day — 24-hour coding sprint across squads",
    title: "24H Build Sprint",
    caption: "Event slot #2 · Builders locked in across the three worlds during sprint hours.",
    category: "event",
    tag: "EVENT DAY",
    accent: "#ffdd59",
  },
  {
    src: assetPath("/picsel/scene-beach.jpg"),
    alt: "PICSEL event day — midnight mentor check-ins and campfire debug",
    title: "Mentor Rounds",
    caption: "Event slot #3 · Late-night judging feedback, coffee runs & team collaborations.",
    category: "event",
    tag: "EVENT DAY",
    accent: "#ffdd59",
  },
  {
    src: assetPath("/picsel/clean-the-end.jpg"),
    alt: "PICSEL event day — final pitches, demos, and victory podium",
    title: "Demos & Podium",
    caption: "Event slot #4 · Grand finale pitches and winning squads taking the diamond crown.",
    category: "event",
    tag: "EVENT DAY",
    accent: "#ffdd59",
  },
];

const ARCHIVE_LECTERNS = [
  {
    id: "first-sponsor",
    label: "Golden Lectern",
    title: "Special Thanks · First Sponsor",
    accent: "#ffdd59",
    pages: [
      {
        heading: "To Our First Sponsor",
        body: "Reserved with gratitude for the very first guild partner stepping forward to back PICSEL 2026 and student builders at VESIT-MCA.",
        footer: "Sponsor spotlight · Reveal coming soon",
      },
      {
        heading: "Why It Matters",
        body: "Your belief powers 24 hours of open building, late-night redstone debugging, mentorship, and student prototypes that outlive hackathon weekend.",
        footer: "Quill Archive · Page 2 of 2",
      },
    ],
  },
  {
    id: "organizers-note",
    label: "Oak Lectern",
    title: "VESIT-MCA × SPICE Chronicle",
    accent: "#a5ed75",
    pages: [
      {
        heading: "Built by Students, for Builders",
        body: "SPICE and VESIT-MCA crafted PICSEL so every team—whether first-time freshman coder or seasoned systems hacker—has a world to explore.",
        footer: "Organizing Committee · Chembur, Mumbai",
      },
      {
        heading: "Three Worlds, One Idea",
        body: "From grounded Overworld tools to resilient Nether architectures and bold End frontiers, thank you for bringing your curiosity to campus.",
        footer: "Quill Archive · Page 2 of 2",
      },
    ],
  },
  {
    id: "community-wall",
    label: "Amethyst Lectern",
    title: "Wall of Love · Community Notes",
    accent: "#d670ff",
    pages: [
      {
        heading: "Notes From the Realm",
        body: "Community shout-outs, alumni messages, and hacker memories from November 2026 will be inscribed right here in the Quill Archive.",
        footer: "Open for community messages soon",
      },
      {
        heading: "Leave Your Mark",
        body: "Join the community guild once registration opens to share what you are excited to craft at PICSEL 2026!",
        footer: "Quill Archive · Page 2 of 2",
      },
    ],
  },
];

function getCountdown(target: number, now: number) {
  const totalSeconds = Math.max(0, Math.floor((target - now) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
  };
}

export function EventCountdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const countdown = now === null ? null : getCountdown(FIRST_WEEK_START, now);
  const weekIsUnderway =
    now !== null && now >= FIRST_WEEK_START && now < FIRST_WEEK_END;

  return (
    <section
      id="event-countdown"
      className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-20 sm:px-6 sm:pt-22 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center gap-4 rounded-xl border border-white/15 bg-[#222f45]/95 px-5 py-6 shadow-xl sm:flex-row sm:gap-10 sm:px-8 sm:py-7">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-[#77c73a]/40 bg-[#77c73a]/15">
            <CalendarDays
              aria-hidden="true"
              className="size-5 text-[#a7e875]"
            />
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#b4ee85]">
              The event window
            </p>
            <h2 className="mt-1 font-pixel text-sm leading-relaxed text-white sm:text-base">
              First week of November 2026
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-white/75">
              Exact event date to be announced · VESIT, Mumbai
            </p>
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
                { label: "Days", value: countdown?.days },
                { label: "Hours", value: countdown?.hours },
                { label: "Minutes", value: countdown?.minutes },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="min-w-[5rem] rounded border border-white/15 bg-[#151e2e]/85 px-3.5 py-2.5 text-center shadow-inner"
                >
                  <span className="block font-pixel text-lg sm:text-xl text-[#ffdd59]">
                    {value === undefined
                      ? "--"
                      : String(value).padStart(2, "0")}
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
  );
}

interface AdventureCalloutProps {
  onOpenRegister: () => void;
}

function PixelWhatsAppIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-5 shrink-0">
      <rect x="3" y="2" width="10" height="10" rx="1" fill="#25d366" stroke="#0b3d1e" strokeWidth="1.2" />
      <path d="M4 12 L2 14.5 L6.5 12 Z" fill="#25d366" stroke="#0b3d1e" strokeWidth="1" />
      <path d="M5.5 5.5 h1.5 v2 h2 v-1 h1.5 v3 h-3 l-2 -2 z" fill="#ffffff" />
    </svg>
  );
}

export function AdventureCallout({ onOpenRegister }: AdventureCalloutProps) {
  const [beamMode, setBeamMode] = useState<"idle" | "register" | "whatsapp">("idle");
  const [whatsappPendingNotice, setWhatsappPendingNotice] = useState(false);

  const beamColor = beamMode === "whatsapp" ? "#25d366" : "#4dedf4";
  const beamGlow =
    beamMode === "whatsapp"
      ? "rgba(37, 211, 102, 0.35)"
      : "rgba(77, 237, 244, 0.32)";

  return (
    <section
      id="register"
      className="relative flex flex-1 flex-col justify-start overflow-hidden border-t border-white/15 bg-[#131d29] pt-[124px] pb-8 sm:pt-[134px] sm:pb-10"
    >
      <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-35" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Consistent Section Header sitting cleanly above the beacon sky beam */}
        <header className="relative z-20 mx-auto mb-6 sm:mb-8 max-w-2xl text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded border border-white/25 bg-[#101826]/90 px-3.5 py-1 backdrop-blur-sm">
            <Sparkles className="size-3.5 text-[#4dedf4]" />
            <span className="font-pixel text-[11px] uppercase tracking-widest text-[#4dedf4]">
              SECTOR 08 · SPAWN BEACON &amp; GUILD
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow-thick tracking-wide leading-tight">
            ENTER THE REALM
          </h2>
        </header>

        {/* Symmetrical 3-Part Layout: Register Card · Center Beacon Altar · WhatsApp Guild Card */}
        <div className="my-auto grid w-full max-w-7xl items-stretch gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-16 xl:gap-20">
          {/* LEFT CARD: Hackathon Registration */}
          <div
            onMouseEnter={() => setBeamMode("register")}
            onMouseLeave={() => setBeamMode("idle")}
            className="flex flex-col justify-between rounded-xl mc-panel border-2 border-[#4dedf4]/55 bg-[#101a28]/92 p-6 shadow-2xl backdrop-blur-md transition-colors hover:border-[#4dedf4] sm:p-7"
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded border border-[#4dedf4]/40 bg-[#4dedf4]/12 px-2.5 py-1 font-pixel text-[9px] tracking-wider text-[#4dedf4]">
                  TEAM REGISTRATION
                </span>
                <span className="rounded border border-white/20 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#a5ed75]">
                  {REGISTRATION_URL ? "PORTAL LIVE" : "BEACON READY"}
                </span>
              </div>

              <h3 className="font-pixel text-base sm:text-lg leading-snug text-white mc-text-shadow">
                Register Your Squad
              </h3>
              <p className="mt-2.5 font-sans text-sm leading-relaxed text-white/80">
                Claim your server slot for 24 hours of building across the Overworld, Nether, and The End.
              </p>

              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 font-sans text-xs sm:text-sm text-white/85">
                <li className="flex items-center gap-2">
                  <span className="font-pixel text-[10px] text-[#4dedf4]">◆</span>
                  <span>Team Size: 2 to 4 Builders</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-pixel text-[10px] text-[#4dedf4]">◆</span>
                  <span>Zero Entry Fee · Meals &amp; Wi-Fi Included</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-pixel text-[10px] text-[#4dedf4]">◆</span>
                  <span>Venue: VESIT Campus, Chembur, Mumbai</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <button
                type="button"
                onFocus={() => setBeamMode("register")}
                onBlur={() => setBeamMode("idle")}
                onClick={() => {
                  sound.playLevelUp();
                  onOpenRegister();
                }}
                className="mc-btn-wood inline-flex w-full items-center justify-center gap-2 rounded px-5 py-3 font-pixel text-xs uppercase tracking-wider"
              >
                <Sparkles aria-hidden="true" className="size-4 text-[#4dedf4]" />
                <span>Register Squad</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>
              {!REGISTRATION_URL && (
                <p className="mt-2 text-center font-mono text-[10px] text-white/55">
                  Official sign-up portal drops soon · click to preview notice
                </p>
              )}
            </div>
          </div>

          {/* CENTER ALTAR: Interactive Minecraft Beacon + Seamless Upward Sky Beam */}
          <div className="relative z-10 flex flex-col items-center justify-center px-2 py-2 sm:px-4">
            <button
              type="button"
              onClick={() => {
                sound.playXpOrb();
                setBeamMode((prev) =>
                  prev === "register"
                    ? "whatsapp"
                    : prev === "whatsapp"
                      ? "idle"
                      : "register",
                );
              }}
              aria-label="Toggle Spawn Beacon beam mode"
              className="relative flex flex-col items-center rounded-2xl p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4dedf4]"
            >
              {/* Soft Atmospheric Halo Centered Behind Pyramid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full blur-2xl transition-colors duration-300"
                style={{ backgroundColor: beamGlow }}
              />

              {/* Exact-Ratio Altar Wrapper so the repeating pixel beam joins seamlessly inside the glass rim */}
              <div className="relative w-44 sm:w-48 aspect-[450/326]">
                {/* Ambient Vertical Glow Column Rising Strictly Upward From Glass Mouth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[95.5%] left-1/2 -translate-x-1/2 h-[90vh] w-[36%] blur-xl transition-all duration-300"
                  style={{
                    background: `linear-gradient(0deg, ${beamColor}bb 0%, ${beamColor}44 55%, transparent 100%)`,
                    opacity: beamMode === "idle" ? 0.45 : 0.85,
                  }}
                />
                {/* Pixel-Matched Minecraft Beacon Beam Texture Continuing Seamlessly Upward */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[95.5%] left-1/2 -translate-x-1/2 h-[90vh] transition-all duration-300"
                  style={{
                    width: "16.444%",
                    backgroundImage: `url(${assetPath("/picsel/beacon-beam-tile.png")})`,
                    backgroundRepeat: "repeat-y",
                    backgroundPosition: "center bottom",
                    backgroundSize: "100% auto",
                    imageRendering: "pixelated",
                    filter:
                      beamMode === "whatsapp"
                        ? "hue-rotate(-52deg) saturate(1.45) brightness(1.06)"
                        : undefined,
                    maskImage:
                      "linear-gradient(to top, #000 0%, #000 58%, rgba(0,0,0,0.4) 88%, rgba(0,0,0,0.12) 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to top, #000 0%, #000 58%, rgba(0,0,0,0.4) 88%, rgba(0,0,0,0.12) 100%)",
                  }}
                />

                {/* Cropped Multi-Type Beacon Pyramid Base */}
                <img
                  src={assetPath("/picsel/beacon-altar-v2.png")}
                  alt="Minecraft Spawn Beacon pyramid"
                  draggable={false}
                  className="relative z-10 h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.82)] [image-rendering:pixelated] select-none transition-all duration-300"
                  style={
                    beamMode === "whatsapp"
                      ? { filter: "drop-shadow(0 0 18px rgba(37,211,102,0.42))" }
                      : undefined
                  }
                />
              </div>

              <span
                className="relative z-20 mt-3 inline-flex items-center gap-1.5 whitespace-nowrap rounded border bg-[#0e1522]/95 px-3 py-1 font-mono text-[10px] uppercase tracking-wider shadow-lg"
                style={{ borderColor: `${beamColor}66`, color: beamColor }}
              >
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: beamColor }}
                />
                {beamMode === "whatsapp"
                  ? "BEACON: GUILD"
                  : beamMode === "register"
                    ? "BEACON: PORTAL"
                    : "CLICK BEACON"}
              </span>
            </button>
          </div>

          {/* RIGHT CARD: Official WhatsApp Community Group */}
          <div
            onMouseEnter={() => setBeamMode("whatsapp")}
            onMouseLeave={() => setBeamMode("idle")}
            className="flex flex-col justify-between rounded-xl mc-panel border-2 border-[#25d366]/55 bg-[#0f1d18]/92 p-6 shadow-2xl backdrop-blur-md transition-colors hover:border-[#25d366] sm:p-7"
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded border border-[#25d366]/45 bg-[#25d366]/15 px-2.5 py-1 font-pixel text-[9px] tracking-wider text-[#55ff55]">
                  <PixelWhatsAppIcon />
                  WHATSAPP GUILD
                </span>
                <span className="rounded border border-white/20 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#ffdd59]">
                  OFFICIAL CHAT
                </span>
              </div>

              <h3 className="font-pixel text-base sm:text-lg leading-snug text-white mc-text-shadow">
                Join the WhatsApp Group
              </h3>
              <p className="mt-2.5 font-sans text-sm leading-relaxed text-white/80">
                Connect directly with fellow builders, find teammates, and get instant event updates from SPICE organizers.
              </p>

              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 font-sans text-xs sm:text-sm text-white/85">
                <li className="flex items-center gap-2">
                  <span className="font-pixel text-[10px] text-[#25d366]">◆</span>
                  <span>Find Teammates &amp; Form Your Party</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-pixel text-[10px] text-[#25d366]">◆</span>
                  <span>Live Problem Statement &amp; Date Drops</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-pixel text-[10px] text-[#25d366]">◆</span>
                  <span>Direct Organizer &amp; Mentor Broadcasts</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              {COMMUNITY_URL ? (
                <a
                  href={COMMUNITY_URL}
                  target="_blank"
                  rel="noreferrer"
                  onFocus={() => setBeamMode("whatsapp")}
                  onBlur={() => setBeamMode("idle")}
                  onClick={() => sound.playLevelUp()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded border-2 border-[#0e4220] bg-gradient-to-b from-[#25d366] to-[#179b47] px-5 py-3 font-pixel text-xs uppercase tracking-wider text-white shadow-[inset_2px_2px_0_rgba(255,255,255,0.35),inset_-2px_-2px_0_rgba(0,0,0,0.35),0_4px_0_#0e4220] transition-all hover:brightness-110 active:translate-y-0.5"
                >
                  <PixelWhatsAppIcon />
                  <span>Join WhatsApp Group</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onFocus={() => setBeamMode("whatsapp")}
                  onBlur={() => setBeamMode("idle")}
                  onClick={() => {
                    sound.playClick();
                    setBeamMode("whatsapp");
                    setWhatsappPendingNotice((prev) => !prev);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded border-2 border-[#0e4220] bg-gradient-to-b from-[#25d366] to-[#179b47] px-5 py-3 font-pixel text-xs uppercase tracking-wider text-white shadow-[inset_2px_2px_0_rgba(255,255,255,0.35),inset_-2px_-2px_0_rgba(0,0,0,0.35),0_4px_0_#0e4220] transition-all hover:brightness-110 active:translate-y-0.5"
                >
                  <PixelWhatsAppIcon />
                  <span>Join WhatsApp Group</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </button>
              )}

              <p className="mt-2 text-center font-mono text-[10px] text-white/55">
                {COMMUNITY_URL
                  ? "Opens official PICSEL WhatsApp invite"
                  : whatsappPendingNotice
                    ? "Invite link drops soon — register squad above to stay in the loop!"
                    : "WhatsApp group invite opening with registrations"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PixelMemberHead({ accent, index }: { accent: string; index: number }) {
  const hairColors = ["#3b2416", "#1e1b24", "#6b4226"];
  const skinColors = ["#e5b28a", "#f1c7a4", "#d49d74"];
  const hair = hairColors[index % hairColors.length];
  const skin = skinColors[index % skinColors.length];

  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="size-8 shrink-0 rounded-sm border border-black shadow-sm"
    >
      <rect width="16" height="16" fill={skin} />
      <rect width="16" height="5" fill={hair} />
      <rect x="0" y="5" width="2" height="3" fill={hair} />
      <rect x="14" y="5" width="2" height="3" fill={hair} />
      {/* Eyes */}
      <rect x="3" y="8" width="2" height="2" fill="#ffffff" />
      <rect x="5" y="8" width="2" height="2" fill={accent} />
      <rect x="9" y="8" width="2" height="2" fill={accent} />
      <rect x="11" y="8" width="2" height="2" fill="#ffffff" />
      {/* Nose & smile */}
      <rect x="6" y="10" width="4" height="2" fill="#be845f" />
      <rect x="5" y="13" width="6" height="1.5" fill="#704028" />
    </svg>
  );
}

function VillageTeamCard({ house }: { house: VillageHouse }) {
  if (house.kind === "council") {
    return (
      <div
        className="w-[340px] sm:w-[430px] rounded-xl mc-panel border-2 bg-[#0f141e]/95 p-4 text-left shadow-[0_24px_60px_rgba(0,0,0,0.88)] backdrop-blur-md"
        style={{ borderColor: house.accent }}
      >
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span
            className="rounded border px-2 py-0.5 font-pixel text-[8px] uppercase tracking-wider"
            style={{
              color: house.accent,
              borderColor: `${house.accent}66`,
              backgroundColor: `${house.accent}1a`,
            }}
          >
            {house.houseName}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-white/65">
            {house.roleTag}
          </span>
        </div>

        <h3 className="font-pixel text-xs sm:text-sm leading-snug text-white mc-text-shadow">
          {house.teamName}
        </h3>
        <p className="mt-1 font-sans text-[11px] leading-relaxed text-white/75">
          {house.summary}
        </p>

        {/* Senior Council (6 Officers) */}
        <div className="mt-3 border-t border-white/15 pt-2.5">
          <span className="mb-1.5 block font-pixel text-[8px] uppercase tracking-wider text-[#ffdd59]">
            SENIOR COUNCIL (6)
          </span>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {house.seniorCouncil?.map((officer, idx) => (
              <div
                key={officer.name}
                className="flex items-center gap-2 rounded-md border border-white/10 bg-[#161f2e]/90 px-2 py-1.5"
              >
                <PixelMemberHead accent={house.accent} index={idx} />
                <div className="min-w-0">
                  <span className="block truncate font-sans text-xs font-semibold text-white">
                    {officer.name}
                  </span>
                  <span className="block truncate font-mono text-[9px] text-[#ffdd59]">
                    {officer.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* First Year Member Council (6 Slots) */}
        <div className="mt-2.5 border-t border-white/15 pt-2">
          <span className="mb-1.5 block font-pixel text-[8px] uppercase tracking-wider text-[#a5ed75]">
            FIRST YEAR COUNCIL ({house.fyCount ?? 6})
          </span>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {Array.from({ length: house.fyCount ?? 6 }, (_, i) => (
              <div
                key={i}
                className="rounded border border-white/10 bg-[#131b29]/85 px-2 py-1 text-center font-mono text-[10px] text-white/80"
              >
                FY Council #{i + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-72 sm:w-80 rounded-xl mc-panel border-2 bg-[#0f141e]/95 p-4 text-left shadow-[0_24px_60px_rgba(0,0,0,0.88)] backdrop-blur-md"
      style={{ borderColor: house.accent }}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span
          className="rounded border px-2 py-0.5 font-pixel text-[8px] uppercase tracking-wider"
          style={{
            color: house.accent,
            borderColor: `${house.accent}66`,
            backgroundColor: `${house.accent}1a`,
          }}
        >
          {house.houseName}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">
          {house.roleTag}
        </span>
      </div>

      <h3 className="font-pixel text-xs sm:text-sm leading-snug text-white mc-text-shadow">
        {house.teamName}
      </h3>
      <p className="mt-1.5 font-sans text-xs leading-relaxed text-white/75">
        {house.summary}
      </p>

      {/* Team Lead */}
      {house.lead && (
        <div className="mt-3 border-t border-white/15 pt-2.5">
          <span className="mb-1 block font-pixel text-[8px] uppercase tracking-wider text-white/55">
            TEAM LEAD
          </span>
          <div
            className="flex items-center gap-2.5 rounded-md border bg-[#192336]/95 px-2.5 py-2"
            style={{ borderColor: `${house.accent}66` }}
          >
            <PixelMemberHead accent={house.accent} index={0} />
            <div className="min-w-0">
              <span className="block truncate font-sans text-xs sm:text-sm font-bold text-white">
                {house.lead.name}
              </span>
              <span
                className="block truncate font-mono text-[10px]"
                style={{ color: house.accent }}
              >
                {house.lead.role}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Crew Members */}
      <div className="mt-2.5 space-y-1.5 border-t border-white/10 pt-2">
        <span className="block font-pixel text-[8px] uppercase tracking-wider text-white/55">
          TEAM MEMBERS
        </span>
        {house.members.map((member, idx) => (
          <div
            key={member}
            className="flex items-center gap-2.5 rounded-md border border-white/10 bg-[#141c2b]/85 px-2.5 py-1.5"
          >
            <PixelMemberHead accent={house.accent} index={idx + 1} />
            <span className="font-mono text-xs text-white/80">
              {member}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MeetTheTeam() {
  const [activeHouseId, setActiveHouseId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const activeHouse =
    VILLAGE_TEAMS.find((team) => team.id === activeHouseId) ?? null;

  return (
    <section
      id="team"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden border-t border-white/15 bg-[#0c130e] select-none"
    >
      {/* Static Village Backdrop + Soft Atmospheric Sunbeam & Particles */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={assetPath("/picsel/spice-village.jpg")}
          alt="Aerial drone view of the PICSEL SPICE village with central Council Hall and five team houses"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/15 to-black/65" />

        {/* Subtle Sunset Golden-Hour Sunbeam Shimmer */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.14, 0.28, 0.14] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-[8%] -top-[12%] h-[65%] w-[62%] mix-blend-screen"
            style={{
              background:
                "radial-gradient(ellipse at top left, rgba(255,222,140,0.28) 0%, rgba(255,196,92,0.08) 46%, transparent 74%)",
            }}
          />
        )}

        {/* Rising Chimney Smoke Wisps over Marketing Cottage & Artisan Studio */}
        {!reducedMotion && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[30.6%] top-[11%] z-10"
            >
              {[0, 1.1, 2.2].map((delay, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 0, x: 0, scale: 0.7 }}
                  animate={{
                    opacity: [0, 0.45, 0],
                    y: [0, -30, -60],
                    x: [0, i % 2 === 0 ? 7 : -5, 10],
                    scale: [0.7, 1.2, 1.7],
                  }}
                  transition={{
                    duration: 3.4,
                    delay,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute size-2.5 rounded-sm bg-white/70 blur-[2px]"
                />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[18.4%] top-[36%] z-10"
            >
              {[0.5, 1.7].map((delay, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 0, x: 0, scale: 0.6 }}
                  animate={{
                    opacity: [0, 0.4, 0],
                    y: [0, -28, -56],
                    x: [0, i % 2 === 0 ? -5 : 6, 8],
                    scale: [0.6, 1.15, 1.6],
                  }}
                  transition={{
                    duration: 3.2,
                    delay,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute size-2 rounded-sm bg-white/65 blur-[2px]"
                />
              ))}
            </div>
          </>
        )}

        {/* Drifting Village Firefly / Sunlight Particles */}
        {!reducedMotion && (
          <DimensionParticles
            dimension="overworld"
            className="z-10 opacity-85"
          />
        )}
      </div>

      {/* Top Overlay Header cleanly positioned over upper green horizon */}
      <header className="pointer-events-none relative z-20 mx-auto max-w-xl px-4 pt-[76px] text-center sm:pt-[84px]">
        <div className="mb-1.5 inline-flex items-center gap-2 rounded border border-white/25 bg-black/65 px-3.5 py-1 backdrop-blur-sm">
          <Home aria-hidden="true" className="size-3.5 text-[#a7e875]" />
          <span className="font-pixel text-[10px] sm:text-[11px] uppercase tracking-widest text-[#a7e875]">
            SECTOR 07 · SPICE VILLAGE
          </span>
        </div>
        <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow-thick tracking-wide leading-tight">
          MEET THE TEAM
        </h2>
      </header>

      {/* Interactive House Hotspots cleanly aligned to structures (z-30 above header) */}
      <div className="absolute inset-0 z-30">
        {VILLAGE_TEAMS.map((house) => {
          const isActive = activeHouseId === house.id;

          return (
            <div
              key={house.id}
              style={{
                left: house.box.left,
                top: house.box.top,
                width: house.box.width,
                height: house.box.height,
              }}
              className="pointer-events-none absolute"
            >
              <button
                type="button"
                onMouseEnter={() => setActiveHouseId(house.id)}
                onMouseLeave={() =>
                  setActiveHouseId((prev) => (prev === house.id ? null : prev))
                }
                onFocus={() => setActiveHouseId(house.id)}
                onClick={() => {
                  sound.playClick();
                  setActiveHouseId((prev) =>
                    prev === house.id ? null : house.id,
                  );
                }}
                aria-expanded={isActive}
                aria-label={`${house.houseName}: ${house.teamName}`}
                className="pointer-events-auto relative flex size-full flex-col items-center justify-end p-2 focus-visible:outline-none"
              >
                {/* Organic Lantern & Window Light Bloom — only illuminates when hovered/active */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {house.lights.map((light, i) => (
                    <span
                      key={i}
                      style={{
                        left: light.left,
                        top: light.top,
                        background: `radial-gradient(circle, ${light.color}d8 0%, ${light.color}55 42%, transparent 74%)`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl mix-blend-screen ${light.size}`}
                    />
                  ))}
                </span>

                {/* Clean House Name Signpost */}
                <span
                  className={`relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded border px-3 py-1 font-pixel text-[9px] sm:text-[10px] tracking-wider shadow-xl transition-colors backdrop-blur-sm ${
                    isActive
                      ? "bg-[#0b1018]/95 text-white"
                      : "border-white/30 bg-black/75 text-white/90 hover:text-white"
                  }`}
                  style={isActive ? { borderColor: house.accent } : undefined}
                >
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-xs"
                    style={{ backgroundColor: house.accent }}
                  />
                  {house.houseName}
                </span>
              </button>

              {/* Desktop Floating Team Card Popover opening cleanly beside the hovered building */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className={`pointer-events-none hidden md:block absolute z-30 ${house.cardClass}`}
                  >
                    <VillageTeamCard house={house} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Mobile Bottom Sheet Card when a house is tapped on narrow viewports */}
      <AnimatePresence>
        {activeHouse && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-4 left-4 right-4 z-30 flex justify-center md:hidden"
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setActiveHouseId(null);
                }}
                aria-label="Close house crew card"
                className="absolute right-2.5 top-2.5 z-10 rounded border border-white/20 bg-black/70 p-1 text-white/75 hover:text-white"
              >
                <X className="size-3.5" />
              </button>
              <VillageTeamCard house={activeHouse} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function EventGallery() {
  const [filter, setFilter] = useState<"all" | "preparation" | "event">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const visibleFrames =
    filter === "all"
      ? GALLERY_FRAMES
      : GALLERY_FRAMES.filter((frame) => frame.category === filter);
  const activePhoto =
    lightboxIndex !== null ? visibleFrames[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleFrames.length,
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleFrames.length) % visibleFrames.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, visibleFrames.length]);

  const filterTabs: Array<{
    id: "all" | "preparation" | "event";
    label: string;
    count: number;
  }> = [
    { id: "all", label: "ALL WALL FRAMES", count: GALLERY_FRAMES.length },
    {
      id: "preparation",
      label: "PREPARATION",
      count: GALLERY_FRAMES.filter((f) => f.category === "preparation").length,
    },
    {
      id: "event",
      label: "EVENT DAY",
      count: GALLERY_FRAMES.filter((f) => f.category === "event").length,
    },
  ];

  return (
    <section
      id="gallery"
      className="relative flex min-h-[100svh] flex-1 flex-col justify-between overflow-hidden border-t border-[#4b2d14] bg-[#22160c] px-4 pt-[92px] pb-7 sm:px-8 sm:pt-[104px] sm:pb-9"
    >
      {/* Full-Section Cozy Minecraft House Interior Wall */}
      <Image
        src={assetPath("/picsel/gallery-house-wall.jpg")}
        alt="Minecraft oak-plank interior gallery wall with hanging warm lanterns"
        fill
        sizes="100vw"
        className="pointer-events-none select-none object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/15 to-black/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(12,7,3,0.68)_100%)]"
      />
      <DimensionParticles dimension="hub" className="opacity-65" />

      {/* Consistent Top Wall Header + Prep/Event Filter */}
      <header className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <h2 className="font-pixel text-xl leading-relaxed text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.92)] sm:text-2xl">
          HACKATHON GALLERY
        </h2>

        <div
          role="tablist"
          aria-label="Filter gallery frames"
          className="mt-3.5 inline-flex flex-wrap items-center justify-center gap-2"
        >
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  sound.playClick();
                  setFilter(tab.id);
                  setLightboxIndex(null);
                }}
                className={`rounded border px-3 py-1.5 font-pixel text-[9px] tracking-wider transition-colors cursor-pointer backdrop-blur-sm ${
                  active
                    ? "border-[#ffdd59] bg-[#3b220c]/95 text-[#ffdd59] shadow-[0_3px_0_#1e1005]"
                    : "border-white/25 bg-black/65 text-white/80 hover:border-white/50 hover:text-white"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
      </header>

      {/* Mounted Oak-Framed Paintings Directly on the House Wall */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-5xl py-3">
        <div
          className={`grid gap-4 sm:gap-5 ${
            visibleFrames.length <= 4
              ? "grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {visibleFrames.map((photo, index) => (
            <button
              key={photo.title}
              type="button"
              onClick={() => {
                sound.playClick();
                setLightboxIndex(index);
              }}
              className="group relative flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffdd59]"
            >
              {/* Hanging wall nail pin */}
              <span
                aria-hidden="true"
                className="mx-auto -mb-1 h-2 w-2.5 rounded-t-xs border border-[#2a1708] bg-[#d6c29d] shadow"
              />

              {/* Authentic Chunky Minecraft Oak Painting Frame */}
              <div className="w-full rounded-md border-[5px] border-[#533015] bg-[#8f5c30] p-1.5 shadow-[inset_2px_2px_0_#be874e,inset_-2px_-2px_0_#3a200b,0_16px_26px_rgba(0,0,0,0.78)] transition-colors group-hover:border-[#ffdd59]">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-2 border-[#341c09] bg-[#0b0d13]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 240px"
                    className="object-cover"
                  />
                </div>

                {/* Engraved Oak Plaque Below Artwork (Zero Overlap on Photo) */}
                <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xs bg-[#2c190a]/90 px-2 py-1 border border-[#4a2b12]">
                  <span className="truncate font-pixel text-[8px] sm:text-[9px] text-white">
                    {photo.title}
                  </span>
                  <span
                    className="shrink-0 font-mono text-[8px] font-semibold uppercase tracking-wider"
                    style={{ color: photo.accent }}
                  >
                    {photo.category === "preparation" ? "PREP" : "EVENT"}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Floor Legend Hint */}
      <p className="relative z-10 mx-auto text-center font-mono text-[10px] tracking-wider text-white/65 drop-shadow">
        CLICK ANY OAK PAINTING TO INSPECT · SWAP PREVIEW SLOTS WITH REAL EVENT
        PHOTOS WHEN NOVEMBER 2026 ARRIVES
      </p>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-[130] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setLightboxIndex(null);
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
                onClick={() => {
                  sound.playClick();
                  setLightboxIndex(null);
                }}
                aria-label="Close gallery preview"
                className="absolute right-4 top-4 z-10 rounded border border-white/25 bg-black/80 p-2 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="size-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border-2 border-[#3b230f] bg-black">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  className="object-contain"
                />

                {visibleFrames.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setLightboxIndex(
                          (lightboxIndex - 1 + visibleFrames.length) %
                            visibleFrames.length,
                        );
                      }}
                      aria-label="Previous gallery painting"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded border border-white/25 bg-black/75 p-2 text-white/85 hover:border-[#ffdd59] hover:text-[#ffdd59] cursor-pointer"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setLightboxIndex(
                          (lightboxIndex + 1) % visibleFrames.length,
                        );
                      }}
                      aria-label="Next gallery painting"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-white/25 bg-black/75 p-2 text-white/85 hover:border-[#ffdd59] hover:text-[#ffdd59] cursor-pointer"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <span className="font-pixel text-xs text-[#ffdd59]">
                    {activePhoto.title}
                  </span>
                  <p className="mt-1 text-xs text-white/70">
                    {activePhoto.caption}
                  </p>
                </div>
                <span
                  className="rounded border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    color: activePhoto.accent,
                    borderColor: `${activePhoto.accent}55`,
                    backgroundColor: "rgba(0,0,0,0.45)",
                  }}
                >
                  {activePhoto.tag} · {lightboxIndex + 1}/{visibleFrames.length}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function WallOfLove() {
  const [lecternIndex, setLecternIndex] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const activeLectern = ARCHIVE_LECTERNS[lecternIndex];
  const activePage = activeLectern.pages[pageIndex] ?? activeLectern.pages[0];

  const selectLectern = (idx: number) => {
    sound.playClick();
    setLecternIndex(idx);
    setPageIndex(0);
  };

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
            "repeating-linear-gradient(90deg, #4b2d14 0px, #4b2d14 14px, #1e1208 14px, #1e1208 18px, #8c2d2d 18px, #8c2d2d 28px, #2b5a8a 28px, #2b5a8a 38px, #3b6e2c 38px, #3b6e2c 48px, #1e1208 48px, #1e1208 54px)",
          backgroundSize: "54px 120px",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#172030] via-[#241a12]/80 to-[#141a24]" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-pixel text-xl leading-relaxed text-white sm:text-3xl">
            SPECIAL THANKS &amp; WALL OF LOVE
          </h2>
        </header>

        {/* Lectern Selector Row */}
        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          {ARCHIVE_LECTERNS.map((lectern, idx) => {
            const isActive = idx === lecternIndex;
            return (
              <button
                key={lectern.id}
                type="button"
                onClick={() => selectLectern(idx)}
                className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#25190e] shadow-[0_0_24px_rgba(255,221,89,0.16)]"
                    : "border-[#4a311a] bg-black/45 hover:border-[#855a31]"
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
                  <span
                    className="block font-mono text-[9px] uppercase tracking-wider"
                    style={{ color: lectern.accent }}
                  >
                    {lectern.label}
                  </span>
                  <span className="mt-0.5 block truncate font-pixel text-[10px] text-white">
                    {lectern.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Open Minecraft Book & Quill Parchment Viewer */}
        <div className="mx-auto max-w-2xl rounded-2xl border-4 border-[#4d2f14] bg-[#ecd6a8] p-6 text-[#2d1c0c] shadow-[inset_0_0_32px_rgba(139,94,43,0.35),0_20px_50px_rgba(0,0,0,0.75)] sm:p-9">
          <div className="mb-4 flex items-center justify-between border-b-2 border-[#b99963] pb-3">
            <div className="flex items-center gap-2">
              <Heart
                aria-hidden="true"
                className="size-4 text-[#b42c3c] fill-[#b42c3c]"
              />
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
              <p className="mt-4 font-sans text-sm leading-7 text-[#3f2914] sm:text-base">
                {activePage.body}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between border-t-2 border-[#b99963] pt-4">
            <span className="font-mono text-[10px] text-[#6b4825]">
              {activePage.footer}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={pageIndex === 0}
                onClick={() => {
                  sound.playClick();
                  setPageIndex((p) => Math.max(0, p - 1));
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
                  sound.playClick();
                  setPageIndex((p) =>
                    Math.min(activeLectern.pages.length - 1, p + 1),
                  );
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
  );
}
