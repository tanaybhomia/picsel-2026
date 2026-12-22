"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Compass,
  Flame,
  Hammer,
  Moon,
  Sparkles,
  Swords,
  Trophy,
  X,
} from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { assetPath, TIMELINE_STAGES } from "@/lib/site";
import { EndBlockIcon, GrassBlockIcon, NetherBlockIcon } from "./brand";

const STAGE_ICONS = [Compass, Hammer, Flame, Moon, Sparkles, Trophy];
const CREEPER_TAUNTS = [
  [
    "New world, new blocks. Keep moving!",
    "Spawn point found. What are we building?",
    "Watch your step, adventurer.",
  ],
  [
    "A crafting table? Cute. Show me the prototype.",
    "First milestone down. I am watching.",
    "Keep your inventory sorted, builder.",
  ],
  [
    "The Nether is hot. Your ideas should be hotter.",
    "That architecture needs more than fire resistance.",
    "Careful—this world bites back.",
  ],
  [
    "Midnight already? I do not get tired.",
    "Still debugging? Boom. Kidding. Mostly.",
    "One more commit. You have got this.",
  ],
  [
    "The sun is up. No more “it works on my machine.”",
    "Polish that demo before the dragon sees it.",
    "Feature freeze. Hands off the redstone.",
  ],
  [
    "You made it to the final boss. Present like a legend!",
    "That pitch is about to go boom—in a good way.",
    "GG, builder. The whole realm is watching.",
  ],
];

const WORLD_STYLES: Record<
  string,
  { accent: string; tint: string; image: string }
> = {
  Overworld: {
    accent: "#a5ed75",
    tint: "rgba(93, 164, 51, 0.2)",
    image: assetPath("/picsel/clean-overworld.jpg"),
  },
  Nether: {
    accent: "#ff8865",
    tint: "rgba(230, 67, 38, 0.2)",
    image: assetPath("/picsel/clean-nether.jpg"),
  },
  "The End": {
    accent: "#d8a0ff",
    tint: "rgba(156, 56, 207, 0.22)",
    image: assetPath("/picsel/clean-the-end.jpg"),
  },
};

function SteveRider() {
  return (
    <svg
      viewBox="0 0 76 92"
      aria-hidden="true"
      className="h-full w-full overflow-visible drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"
    >
      <path fill="#a86f4d" d="M24 4h35v31H24z" />
      <path fill="#6f412f" d="M24 4h35v8H24zM24 4h7v31h-7z" />
      <path fill="#e6b089" d="M31 14h23v17H31z" />
      <path fill="#33251e" d="M34 20h5v4h-5zm14 0h5v4h-5z" />
      <path fill="#326a99" d="M19 36h43v27H19z" />
      <path fill="#234d73" d="M19 36h9v27h-9z" />
      <path fill="#b77b55" d="M12 38h8v27h-8zm42 0h8v24h-8z" />
      <path fill="#2e3440" d="M24 62h14v21H24zm21 0h14v21H45z" />
      <path fill="#17202a" d="M21 81h19v7H21zm21 0h20v7H42z" />
      <path fill="#8d5b3f" d="M18 43 5 55l5 5 13-12zm44-2 10 10-5 6-11-9z" />
      <path fill="#aeb7bd" d="m3 54 4-4 10 11-4 4z" />
    </svg>
  );
}

function CreeperModel({
  exploding,
  walkingTilt,
}: {
  exploding: boolean;
  walkingTilt?: number;
}) {
  return (
    <div className="relative h-12 w-10 sm:h-14 sm:w-12">
      <AnimatePresence>
        {exploding ? (
          <motion.div
            key="blast"
            initial={{ opacity: 0, scale: 0.15 }}
            animate={{ opacity: [0, 1, 0.9, 0], scale: [0.15, 1, 2.2, 3] }}
            transition={{
              duration: 1.35,
              times: [0, 0.18, 0.48, 1],
              ease: "easeOut",
            }}
            className="absolute inset-[-100%] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,235,1) 0%, rgba(255,226,102,0.98) 15%, rgba(255,127,46,0.8) 35%, rgba(255,55,30,0.28) 57%, transparent 73%)",
              filter: "blur(2px)",
            }}
          />
        ) : (
          <motion.svg
            key="creeper"
            viewBox="0 0 64 80"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: [0, -3, 0], rotate: walkingTilt ?? 0 }}
            exit={{ opacity: 0, scale: 0.45, rotate: 15 }}
            transition={{
              y: { duration: 0.65, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 0.18 },
            }}
            aria-hidden="true"
            className="relative z-10 h-full w-full drop-shadow-[0_0_16px_rgba(123,255,101,0.55)]"
          >
            <path fill="#234d2a" d="M9 3h46v43H9z" />
            <path fill="#63c95b" d="M15 8h34v31H15z" />
            <path
              fill="#a4eb6a"
              d="M15 8h9v8h-9zm25 0h9v8h-9zM24 31h16v8H24z"
            />
            <path
              fill="#132019"
              d="M19 17h9v9h-9zm18 0h9v9h-9zm-9 9h9v8h-9zM19 34h9v10h-9zm18 0h9v10h-9z"
            />
            <path fill="#358242" d="M12 47h40v25H12z" />
            <path fill="#58ba50" d="M17 49h30v19H17z" />
            <path fill="#2b6a37" d="M15 71h14v8H15zm21 0h14v8H36z" />
          </motion.svg>
        )}
      </AnimatePresence>
      {exploding &&
        Array.from({ length: 9 }, (_, index) => (
          <motion.span
            key={index}
            aria-hidden="true"
            initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              x: Math.cos((index / 9) * Math.PI * 2) * 46,
              y: Math.sin((index / 9) * Math.PI * 2) * 46,
              scale: [0, 1.4, 0.2],
            }}
            transition={{ duration: 1.05, delay: 0.08 }}
            className="absolute left-1/2 top-1/2 z-10 size-1.5 bg-[#ffdd59] shadow-[0_0_12px_#ff7b32]"
          />
        ))}
    </div>
  );
}

function CinematicJourney({
  selectedIndex,
  dialogue,
  onCreeperTaunt,
}: {
  selectedIndex: number;
  dialogue: string;
  onCreeperTaunt: () => void;
}) {
  const stage = TIMELINE_STAGES[selectedIndex];
  const worldStyle = WORLD_STYLES[stage.world] ?? WORLD_STYLES.Overworld;
  const isFinal = selectedIndex === TIMELINE_STAGES.length - 1;
  const isEndFlight = selectedIndex >= 4;

  return (
    <div className="relative mb-12 aspect-[16/8] min-h-64 overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#0b0d13] shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:mb-16 sm:aspect-[2.25/1] sm:min-h-80">
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.world}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={worldStyle.image}
            alt={`${stage.world} cinematic background`}
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[#080a10]/95 via-[#080a10]/50 to-[#080a10]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080a10]/95 via-transparent to-[#080a10]/20" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{
          duration: 24,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear",
        }}
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(255,255,255,.45) 0 1px, transparent 2px), radial-gradient(circle at 70% 56%, rgba(255,255,255,.5) 0 1px, transparent 2px), radial-gradient(circle at 45% 72%, rgba(255,255,255,.4) 0 1px, transparent 2px)",
          backgroundSize: "170px 140px, 230px 180px, 140px 190px",
        }}
      />

      {isEndFlight && (
        <motion.div
          key="dragon-flight"
          initial={{ x: "-8%", y: 10, opacity: 0 }}
          animate={{ x: ["-5%", "7%", "-5%"], y: [0, -13, 0], opacity: 1 }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[-5%] top-[3%] h-[88%] w-[61%]"
        >
          <Image
            src={assetPath("/picsel/ender-dragon-boss.jpg")}
            alt=""
            fill
            sizes="(max-width: 768px) 60vw, 700px"
            className="object-contain mix-blend-screen"
          />
          <motion.div
            className="absolute left-[22%] top-[37%] h-[27%] w-[16%]"
            animate={{ y: [0, -2, 0], rotate: [-3, 2, -3] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <SteveRider />
          </motion.div>
        </motion.div>
      )}

      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 sm:p-8">
        <div className="max-w-xl">
          <div className="mb-3 flex items-center gap-2">
            <span
              className="size-2 animate-pulse rounded-full"
              style={{ backgroundColor: worldStyle.accent }}
            />
            <span
              className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] sm:text-[10px]"
              style={{ color: worldStyle.accent }}
            >
              Cinematic quest log · {stage.world}
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.phase}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <h3 className="max-w-lg font-display text-xl font-bold leading-tight text-white drop-shadow-lg sm:text-3xl">
                {isFinal ? "The final pitch. The final blast." : stage.name}
              </h3>
              <p className="mt-2 max-w-lg text-xs leading-5 text-white/75 sm:text-sm sm:leading-6">
                {isFinal
                  ? "Present your build, claim your victory, and let the finale explode."
                  : stage.desc}
              </p>
              <button
                type="button"
                onClick={onCreeperTaunt}
                aria-label="Ask the Creeper to say something else"
                className="mt-4 flex max-w-lg items-center gap-2 rounded-lg border border-[#77c73a]/35 bg-black/60 px-3 py-2 text-left shadow-[0_0_18px_rgba(119,199,58,0.12)] transition hover:border-[#a4eb6a]/70 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a4eb6a]"
              >
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center border border-[#77c73a]/50 bg-[#18351d]"
                >
                  <svg viewBox="0 0 24 28" className="size-5">
                    <path fill="#76dc68" d="M3 1h18v18H3zM5 19h14v8H5z" />
                    <path
                      fill="#14251a"
                      d="M6 6h4v4H6zm8 0h4v4h-4zm-8 5h4v5H6zm8 0h4v5h-4z"
                    />
                  </svg>
                </span>
                <span
                  aria-live="polite"
                  className="text-[11px] leading-5 text-white/85 sm:text-xs"
                >
                  <span className="mr-1 font-mono text-[9px] uppercase tracking-wider text-[#a4eb6a]">
                    Creeper:
                  </span>
                  “{dialogue}”
                  <span className="ml-2 font-mono text-[9px] text-white/40">
                    TAP TO REPLY
                  </span>
                </span>
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="hidden shrink-0 flex-col items-end sm:flex">
          <span className="font-pixel text-[10px] text-white/65">
            PHASE {stage.phase}
          </span>
          <span
            className="mt-2 rounded-full border px-3 py-1 font-mono text-xs"
            style={{
              borderColor: `${worldStyle.accent}80`,
              color: worldStyle.accent,
            }}
          >
            {stage.day}
          </span>
        </div>
      </div>

      {isFinal && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{
            duration: 1.25,
            delay: 0.8,
            repeat: Infinity,
            repeatDelay: 2.2,
          }}
          className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_82%_58%,rgba(255,170,43,0.48),transparent_34%)] mix-blend-screen"
        />
      )}
    </div>
  );
}

export function Timeline() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [tauntIndex, setTauntIndex] = useState(0);
  const [walkingTilt, setWalkingTilt] = useState(0);
  const [summaryDismissed, setSummaryDismissed] = useState(false);
  const [summaryExpanded, setSummaryExpanded] = useState(true);
  const timelinePathRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelinePathRef,
    offset: ["start center", "end center"],
  });
  const creeperTop = useTransform(scrollYProgress, [0, 1], ["6%", "94%"]);
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "88%"]);
  const selectedStage = TIMELINE_STAGES[selectedIndex];
  const isJourneyComplete = selectedIndex === TIMELINE_STAGES.length - 1;
  const dialogue =
    CREEPER_TAUNTS[selectedIndex][
      tauntIndex % CREEPER_TAUNTS[selectedIndex].length
    ];

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextIndex = Math.min(
      TIMELINE_STAGES.length - 1,
      Math.round(progress * (TIMELINE_STAGES.length - 1)),
    );
    setSelectedIndex((currentIndex) =>
      currentIndex === nextIndex ? currentIndex : nextIndex,
    );
    setWalkingTilt(Math.sin(progress * Math.PI * 16) * 7);
    if (nextIndex < TIMELINE_STAGES.length - 1 && summaryDismissed) {
      setSummaryDismissed(false);
    }
  });

  const advanceTaunt = () => {
    setTauntIndex(
      (index) => (index + 1) % CREEPER_TAUNTS[selectedIndex].length,
    );
  };

  const selectStage = (index: number) => {
    setSelectedIndex(index);
    setTauntIndex(0);
  };

  return (
    <section
      id="timeline"
      className="relative isolate flex-1 flex flex-col justify-center overflow-hidden border-y border-white/15 bg-[#182234] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={assetPath("/picsel/clean-hub-portals.jpg")}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-[0.14]"
        />
        <div className="absolute inset-0 bg-[#161f2f]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(77,237,244,0.14),transparent_55%),radial-gradient(ellipse_at_100%_80%,rgba(156,56,207,0.14),transparent_40%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4dedf4]/20 bg-[#4dedf4]/[0.07] px-4 py-2">
            <CalendarDays
              aria-hidden="true"
              className="size-4 text-[#4dedf4]"
            />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9ceff2]">
              The expedition · 24 hours
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-wide text-white sm:text-5xl">
            The quest <span className="text-[#ffdd59]">unfolds.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Follow the trail from the Overworld into the night, then take flight
            toward the final pitch. Select a milestone to watch the journey move
            between worlds.
          </p>
        </motion.header>

        <CinematicJourney
          selectedIndex={selectedIndex}
          dialogue={dialogue}
          onCreeperTaunt={advanceTaunt}
        />

        <div ref={timelinePathRef} className="relative mx-auto max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[17px] top-6 w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            className="absolute left-[17px] top-6 w-px origin-top bg-gradient-to-b from-[#a5ed75] via-[#ff8865] to-[#d8a0ff] sm:left-1/2 sm:-translate-x-1/2"
            style={{ height: progressHeight }}
          />
          <motion.div
            aria-hidden="true"
            style={{ top: creeperTop }}
            className="pointer-events-none absolute left-[17px] z-20 -translate-x-1/2 -translate-y-1/2 sm:left-1/2"
          >
            <div className="relative flex flex-col items-center">
              <CreeperModel
                exploding={isJourneyComplete}
                walkingTilt={walkingTilt}
              />
              <span className="mt-1 hidden whitespace-nowrap rounded border border-[#77c73a]/40 bg-black/85 px-2 py-0.5 font-mono text-[9px] text-[#a5ed75] shadow-md sm:block">
                {selectedStage.day}
              </span>
            </div>
          </motion.div>

          <ol className="space-y-5 sm:space-y-8">
            {TIMELINE_STAGES.map((stage, index) => {
              const Icon = STAGE_ICONS[index] ?? Swords;
              const worldStyle =
                WORLD_STYLES[stage.world] ?? WORLD_STYLES.Overworld;
              const isSelected = selectedIndex === index;
              const isRight = index % 2 === 1;

              return (
                <motion.li
                  key={stage.phase}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(index * 0.045, 0.2),
                  }}
                  className="relative grid grid-cols-[36px_minmax(0,1fr)] items-center gap-x-3 sm:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] sm:gap-x-4"
                >
                  <button
                    type="button"
                    onClick={(event) => {
                      selectStage(index);
                      event.currentTarget.closest("li")?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                    }}
                    aria-pressed={isSelected}
                    aria-label={`Select phase ${stage.phase}: ${stage.name}`}
                    className={`group col-start-2 row-start-1 w-full rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090b11] sm:p-5 ${
                      isRight ? "sm:col-start-3" : "sm:col-start-1"
                    } ${
                      isSelected
                        ? "border-white/25 bg-[#151923] shadow-[0_14px_40px_rgba(0,0,0,0.3)]"
                        : "border-white/[0.08] bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.05]"
                    }`}
                    style={{
                      ...(isSelected
                        ? { borderColor: `${worldStyle.accent}80` }
                        : {}),
                    }}
                  >
                    <span className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em]"
                        style={{
                          color: worldStyle.accent,
                          backgroundColor: worldStyle.tint,
                        }}
                      >
                        <span
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: worldStyle.accent }}
                        />
                        {stage.world}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                        {stage.tag}
                      </span>
                    </span>

                    <span className="block text-base font-semibold leading-snug text-white transition-colors group-hover:text-[#ffdd59] sm:text-lg">
                      {stage.name}
                    </span>
                    <span className="mt-2 flex items-center gap-2 font-mono text-xs text-white/60">
                      <CalendarDays
                        aria-hidden="true"
                        className="size-3.5 shrink-0"
                        style={{ color: worldStyle.accent }}
                      />
                      {stage.day}
                    </span>
                    <span className="mt-3 block text-xs leading-6 text-white/60 sm:text-sm">
                      {stage.desc}
                    </span>
                  </button>

                  <span
                    aria-hidden="true"
                    className={`z-10 col-start-1 row-start-1 grid size-9 place-items-center rounded-xl border bg-[#0c0f16] transition-all duration-300 sm:col-start-2 sm:size-12 ${
                      isSelected
                        ? "scale-110 shadow-[0_0_24px_rgba(255,255,255,0.12)]"
                        : ""
                    }`}
                    style={{
                      color: worldStyle.accent,
                      borderColor: isSelected
                        ? worldStyle.accent
                        : `${worldStyle.accent}50`,
                      backgroundColor: isSelected ? worldStyle.tint : "#0c0f16",
                    }}
                  >
                    <Icon className="size-4 sm:size-5" />
                  </span>
                  <span
                    className="hidden sm:block sm:row-start-1"
                    aria-hidden="true"
                  />
                </motion.li>
              );
            })}
          </ol>
        </div>

        <div
          className="mx-auto mt-9 flex max-w-5xl items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-xs text-white/50 sm:hidden"
          aria-live="polite"
        >
          <span className="font-mono text-[#ffdd59]">
            PHASE {selectedStage.phase}
          </span>
          <span className="truncate">{selectedStage.day}</span>
        </div>
      </div>

      <AnimatePresence>
        {isJourneyComplete && !summaryDismissed && (
          <motion.aside
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            role="status"
            className="fixed bottom-20 right-5 z-40 w-[min(22rem,calc(100vw-2.5rem))] rounded-xl border-2 border-[#d8a0ff]/45 bg-[#10121b]/95 p-3.5 shadow-[0_18px_45px_rgba(0,0,0,0.8)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#d8a0ff]">
                  Full timeline unlocked
                </span>
                <span className="mt-0.5 block font-pixel text-[10px] text-white">
                  24-Hour Quest Summary
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSummaryExpanded((prev) => !prev)}
                  aria-label={
                    summaryExpanded
                      ? "Collapse timeline summary"
                      : "Expand timeline summary"
                  }
                  className="rounded border border-white/15 bg-black/50 p-1 text-white/70 hover:text-white cursor-pointer"
                >
                  {summaryExpanded ? (
                    <ChevronDown className="size-3.5" />
                  ) : (
                    <ChevronUp className="size-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSummaryDismissed(true)}
                  aria-label="Close timeline summary"
                  className="rounded border border-white/15 bg-black/50 p-1 text-white/70 hover:text-white cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            </div>

            {summaryExpanded && (
              <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5">
                {TIMELINE_STAGES.map((stage, idx) => (
                  <li key={stage.phase}>
                    <button
                      type="button"
                      onClick={() => selectStage(idx)}
                      className={`flex w-full items-center gap-2.5 rounded px-2 py-1 text-left transition cursor-pointer ${
                        selectedIndex === idx
                          ? "bg-white/10 text-white"
                          : "text-white/70 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {stage.world === "Overworld" ? (
                        <GrassBlockIcon className="size-3.5 shrink-0" />
                      ) : stage.world === "Nether" ? (
                        <NetherBlockIcon className="size-3.5 shrink-0" />
                      ) : (
                        <EndBlockIcon className="size-3.5 shrink-0" />
                      )}
                      <span className="min-w-0 flex-1 truncate text-[11px] font-medium">
                        {stage.name}
                      </span>
                      <span className="shrink-0 font-mono text-[9px] text-[#ffdd59]">
                        {stage.day.replace("Day ", "D")}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  );
}
