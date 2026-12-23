"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Flame,
  Hammer,
  Moon,
  Sparkles,
  Trophy,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { assetPath, TIMELINE_STAGES } from "@/lib/site";
import { sound } from "@/lib/sound";
import { EndBlockIcon, GrassBlockIcon, NetherBlockIcon } from "./brand";

const STAGE_ICONS = [Compass, Hammer, Flame, Moon, Sparkles, Trophy];

const CREEPER_NOTES = [
  "All aboard! Morning check-in at VESIT!",
  "Sun is high! Start committing!",
  "Sunset glow—Nether mentor check!",
  "Midnight speedrun under the moon!",
  "Day 2 sunrise! Polish your build!",
  "Noon finale: Present to the Realm!",
];

const TRACK_STATIONS = [8, 24.8, 41.6, 58.4, 75.2, 92];

type TimeOfDayKey = "sunrise" | "noon" | "sunset" | "night";

const TIME_SCENES: Record<
  TimeOfDayKey,
  { src: string; alt: string; label: string }
> = {
  sunrise: {
    src: assetPath("/picsel/beach-sunrise.jpg"),
    alt: "Minecraft sunny morning beach sunrise",
    label: "MORNING SUNRISE",
  },
  noon: {
    src: assetPath("/picsel/beach-noon.jpg"),
    alt: "Minecraft bright midday sun over ocean beach",
    label: "HIGH NOON · CLEAR SKY",
  },
  sunset: {
    src: assetPath("/picsel/scene-beach.jpg"),
    alt: "Minecraft warm golden sunset on the beach",
    label: "GOLDEN SUNSET",
  },
  night: {
    src: assetPath("/picsel/beach-night.jpg"),
    alt: "Minecraft starry night with glowing moon over beach campfire",
    label: "MIDNIGHT · STARLIGHT",
  },
};

const PHASE_TIME_OF_DAY: TimeOfDayKey[] = [
  "sunrise", // Phase 01 · Day 1 · 08:30 AM
  "noon", // Phase 02 · Day 1 · 11:00 AM
  "sunset", // Phase 03 · Day 1 · 04:30 PM
  "night", // Phase 04 · Day 1 · 11:59 PM
  "sunrise", // Phase 05 · Day 2 · 08:00 AM
  "noon", // Phase 06 · Day 2 · 11:30 AM
];

const WORLD_THEME: Record<
  string,
  { accent: string; glow: string; bgTint: string }
> = {
  Overworld: {
    accent: "#88e33e",
    glow: "rgba(136, 227, 62, 0.25)",
    bgTint: "rgba(93, 164, 51, 0.22)",
  },
  Nether: {
    accent: "#ff773d",
    glow: "rgba(255, 119, 61, 0.28)",
    bgTint: "rgba(230, 67, 38, 0.24)",
  },
  "The End": {
    accent: "#d670ff",
    glow: "rgba(214, 112, 255, 0.28)",
    bgTint: "rgba(156, 56, 207, 0.24)",
  },
};

function splitDayTime(dayStr: string): { dayLabel: string; timeLabel: string } {
  const parts = dayStr.split("·").map((s) => s.trim());
  return {
    dayLabel: (parts[0] ?? "Day 1").toUpperCase(),
    timeLabel: parts[1] ?? "",
  };
}

function WorldBlockBadge({ world }: { world: string }) {
  if (world === "Overworld")
    return <GrassBlockIcon className="size-4 shrink-0" />;
  if (world === "Nether")
    return <NetherBlockIcon className="size-4 shrink-0" />;
  return <EndBlockIcon className="size-4 shrink-0" />;
}

/**
 * Layers Minecart back -> Creeper torso -> front iron lip so the Creeper sits physically inside.
 */
function CreeperInMinecart({
  isMoving,
  reducedMotion,
}: {
  isMoving: boolean;
  reducedMotion: boolean | null;
}) {
  return (
    <motion.div
      animate={
        reducedMotion
          ? undefined
          : isMoving
            ? { y: [0, -4, 0], rotate: [0, -2, 1.5, 0] }
            : { y: [0, -1.5, 0] }
      }
      transition={{
        duration: isMoving ? 0.34 : 2.6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative size-26 sm:size-32 select-none"
    >
      <img
        src={assetPath("/picsel/minecart.png")}
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{ imageRendering: "pixelated" }}
        className="absolute inset-0 z-10 size-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)]"
      />

      <svg
        viewBox="0 0 64 72"
        aria-hidden="true"
        className="absolute left-[22%] bottom-[28%] z-20 w-[56%] drop-shadow-[0_0_12px_rgba(119,199,58,0.45)]"
      >
        <path fill="#234d2a" d="M10 4h44v40H10z" />
        <path fill="#63c95b" d="M15 8h34v32H15z" />
        <path fill="#a4eb6a" d="M15 8h9v7h-9zm25 0h9v7h-9zM24 30h16v8H24z" />
        <path
          fill="#132019"
          d="M19 16h9v8h-9zm18 0h9v8h-9zm-9 8h9v8h-9zM19 32h9v9h-9zm18 0h9v9h-9z"
        />
        <path fill="#358242" d="M14 44h36v26H14z" />
        <path fill="#58ba50" d="M19 46h26v22H19z" />
      </svg>

      <img
        src={assetPath("/picsel/minecart-front.png")}
        alt="Minecraft Creeper riding inside a Minecart"
        draggable={false}
        style={{ imageRendering: "pixelated" }}
        className="pointer-events-none absolute inset-0 z-30 size-full object-contain"
      />
    </motion.div>
  );
}

export function Timeline() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const reducedMotion = useReducedMotion();

  const stage = TIMELINE_STAGES[selectedIndex];
  const timeKey = PHASE_TIME_OF_DAY[selectedIndex] ?? "sunrise";
  const activeScene = TIME_SCENES[timeKey];
  const theme = WORLD_THEME[stage.world] ?? WORLD_THEME.Overworld;
  const StageIcon = STAGE_ICONS[selectedIndex] ?? Compass;
  const cartPercent = TRACK_STATIONS[selectedIndex] ?? 8;
  const atLastStage = selectedIndex === TIMELINE_STAGES.length - 1;
  const { dayLabel, timeLabel } = splitDayTime(stage.day);

  const triggerStage = (nextIndex: number) => {
    const clamped = Math.max(
      0,
      Math.min(TIMELINE_STAGES.length - 1, nextIndex),
    );
    if (clamped === selectedIndex) return;
    if (clamped === TIMELINE_STAGES.length - 1) {
      sound.playLevelUp();
    } else {
      sound.playClick();
    }
    setIsRolling(true);
    setSelectedIndex(clamped);
  };

  useEffect(() => {
    if (!isRolling) return;
    const timer = window.setTimeout(() => setIsRolling(false), 380);
    return () => window.clearTimeout(timer);
  }, [isRolling, selectedIndex]);

  useEffect(() => {
    const handleStep = (event: Event) => {
      const dir = (event as CustomEvent<"next" | "prev">).detail;
      setSelectedIndex((prev) => {
        const next =
          dir === "next"
            ? Math.min(TIMELINE_STAGES.length - 1, prev + 1)
            : Math.max(0, prev - 1);
        if (next !== prev) {
          if (next === TIMELINE_STAGES.length - 1) {
            sound.playLevelUp();
          } else {
            sound.playClick();
          }
          setIsRolling(true);
        }
        return next;
      });
    };
    window.addEventListener("picsel-timeline-step", handleStep);
    return () => window.removeEventListener("picsel-timeline-step", handleStep);
  }, []);

  return (
    <section
      id="timeline"
      data-stage-index={selectedIndex}
      data-stage-max={TIMELINE_STAGES.length - 1}
      className="relative flex h-[100svh] min-h-[640px] w-full flex-col justify-between overflow-hidden border-t border-white/15 bg-[#101826] pt-[96px] pb-0 sm:pt-[108px]"
    >
      {/* Smooth Crossfading Sunrise / Noon / Sunset / Moonlit Night Beach Backgrounds */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {(Object.keys(TIME_SCENES) as TimeOfDayKey[]).map((key) => {
          const scene = TIME_SCENES[key];
          const isCurrent = key === timeKey;
          return (
            <Image
              key={key}
              src={scene.src}
              alt={scene.alt}
              fill
              sizes="100vw"
              loading="eager"
              className={`object-cover object-center transition-opacity duration-700 ease-in-out ${
                isCurrent ? "opacity-95" : "opacity-0"
              }`}
            />
          );
        })}
      </div>

      {/* Light Horizon Contrast Veil */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/35" />

      {/* Header + Prominent Date/Time Stage Card */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-between px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded border border-white/25 bg-black/65 px-3.5 py-1 backdrop-blur-sm">
            <CalendarDays className="size-3.5 text-[#ffdd59]" />
            <span className="font-pixel text-[11px] uppercase tracking-widest text-[#ffdd59]">
              SECTOR 05 · {activeScene.label}
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow-thick tracking-wide leading-tight">
            QUEST TIMELINE
          </h2>
        </header>

        {/* Centered Stage Info Card with High-Visibility Date & Time Banner */}
        <div className="my-auto w-full max-w-3xl py-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.phase}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl mc-panel border-2 bg-[#111927]/88 p-5 sm:p-7 shadow-[0_24px_65px_rgba(0,0,0,0.75)] backdrop-blur-md"
              style={{
                borderColor: `${theme.accent}aa`,
                boxShadow: `0 0 36px ${theme.glow}, 0 24px 65px rgba(0,0,0,0.75)`,
              }}
            >
              {/* Prominent Date & Time Strip right at top of card */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3.5">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#ffdd59]/60 bg-[#ffdd59]/15 text-[#ffdd59]">
                    <Clock className="size-5" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#ffdd59]">
                      {dayLabel} · SCHEDULE CHECKPOINT
                    </span>
                    <span className="font-pixel text-base sm:text-xl text-white mc-text-shadow">
                      {timeLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-pixel text-[9px] tracking-wider"
                    style={{
                      color: theme.accent,
                      borderColor: `${theme.accent}66`,
                      backgroundColor: theme.bgTint,
                    }}
                  >
                    <StageIcon className="size-3.5" />
                    PHASE {stage.phase}/0{TIMELINE_STAGES.length}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded border border-white/20 bg-black/50 px-2.5 py-1 font-mono text-xs text-white/95">
                    <WorldBlockBadge world={stage.world} />
                    {stage.world}
                  </span>
                </div>
              </div>

              <h3 className="font-pixel text-base sm:text-xl leading-snug text-white mc-text-shadow">
                {stage.name}
              </h3>

              <p className="mt-2.5 font-sans text-sm sm:text-base leading-relaxed text-white/90">
                {stage.desc}
              </p>

              {/* Prev / Next Controls + Clear Scroll Status */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3.5">
                <span className="font-mono text-xs font-semibold text-white/80">
                  {atLastStage
                    ? "Last stop reached · Scroll down for FAQ"
                    : `Scroll down -> Phase 0${selectedIndex + 2} (${splitDayTime(TIMELINE_STAGES[selectedIndex + 1].day).timeLabel})`}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => triggerStage(selectedIndex - 1)}
                    disabled={selectedIndex === 0}
                    aria-label="Previous timeline phase"
                    className="mc-btn-stone inline-flex items-center gap-1 rounded px-3.5 py-1.5 font-pixel text-[10px] tracking-wider disabled:opacity-40"
                  >
                    <ChevronLeft className="size-3.5" />
                    <span>PREV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerStage(selectedIndex + 1)}
                    disabled={atLastStage}
                    aria-label="Next timeline phase"
                    className="mc-btn-wood inline-flex items-center gap-1 rounded px-3.5 py-1.5 font-pixel text-[10px] tracking-wider disabled:opacity-40"
                  >
                    <span>NEXT</span>
                    <ChevronRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Edge-to-Edge Minecraft Railway Track + Creeper Inside Minecart */}
      <div className="relative z-20 w-full select-none">
        {/* Creeper in Minecart smoothly gliding between stations */}
        <motion.div
          animate={{ left: `${cartPercent}%` }}
          transition={
            reducedMotion
              ? { duration: 0.1 }
              : { type: "spring", stiffness: 145, damping: 21 }
          }
          className="pointer-events-none absolute -top-21 z-30 flex -translate-x-1/2 flex-col items-center sm:-top-25"
        >
          <div className="mb-1 hidden rounded border border-[#77c73a]/60 bg-[#0d1610]/92 px-2.5 py-0.5 shadow-lg sm:block">
            <span className="whitespace-nowrap font-mono text-[10px] text-[#a5ed75]">
              {CREEPER_NOTES[selectedIndex]}
            </span>
          </div>

          <CreeperInMinecart
            isMoving={isRolling}
            reducedMotion={reducedMotion}
          />
        </motion.div>

        {/* Continuous Rail Strip with Visible Time & Date per Stop */}
        <div className="relative mx-auto w-full border-t-2 border-black/80 bg-[#252831]/95 pb-4 pt-3.5 shadow-[0_-10px_28px_rgba(0,0,0,0.55)] backdrop-blur-xs">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-2.5 h-7"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #6d4822 0px, #6d4822 8px, transparent 8px, transparent 28px)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-3 h-1.5 border-y border-black/50 bg-gradient-to-b from-[#d0d7de] to-[#7c8591]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-7 h-1.5 border-y border-black/50 bg-gradient-to-b from-[#b8c1cb] to-[#67707c]"
          />

          <motion.div
            aria-hidden="true"
            animate={{ width: `${cartPercent}%` }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute left-0 top-[19px] h-1 bg-[#ff4757] shadow-[0_0_12px_#ff4757]"
          />

          {/* 6 Station Stops with Day + Time Clearly Displayed */}
          <div className="relative mx-auto grid max-w-[1440px] grid-cols-6 px-1.5 sm:px-6">
            {TIMELINE_STAGES.map((stop, idx) => {
              const isCurrent = idx === selectedIndex;
              const isVisited = idx <= selectedIndex;
              const stopTheme =
                WORLD_THEME[stop.world] ?? WORLD_THEME.Overworld;
              const stopDT = splitDayTime(stop.day);
              return (
                <button
                  key={stop.phase}
                  type="button"
                  onClick={() => triggerStage(idx)}
                  aria-pressed={isCurrent}
                  className="group relative flex flex-col items-center pt-5 text-center focus-visible:outline-none"
                >
                  <span
                    className={`mb-2 grid size-4 place-items-center rounded-xs border-2 transition-colors sm:size-5 ${
                      isCurrent ? "bg-black" : "bg-[#171b24]"
                    }`}
                    style={{
                      borderColor: isVisited
                        ? stopTheme.accent
                        : "rgba(255,255,255,0.32)",
                      boxShadow: isCurrent
                        ? `0 0 14px ${stopTheme.accent}`
                        : undefined,
                    }}
                  >
                    <span
                      className="size-1.5 sm:size-2"
                      style={{
                        backgroundColor: isVisited
                          ? stopTheme.accent
                          : "rgba(255,255,255,0.28)",
                      }}
                    />
                  </span>

                  <span
                    className="font-pixel text-[9px] sm:text-[10px] tracking-wider"
                    style={{ color: isCurrent ? stopTheme.accent : "#ffdd59" }}
                  >
                    {stopDT.timeLabel}
                  </span>
                  <span className="mt-0.5 font-mono text-[9px] sm:text-[10px] font-bold uppercase text-white/75">
                    {stopDT.dayLabel}
                  </span>
                  <span className="mt-0.5 hidden max-w-[130px] truncate font-sans text-[11px] font-medium text-white/70 group-hover:text-white lg:block">
                    {stop.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
