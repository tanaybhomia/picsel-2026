"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/site";
import { sound } from "@/lib/sound";
import { DimensionParticles } from "./particles";

interface WelcomePreludeProps {
  onEnterPortals?: () => void;
  onExploreWorlds?: () => void;
}

interface SignMessage {
  id: number;
  checkpoint: string;
  shortLabel: string;
  title: string;
  body: string;
  accent: string;
}

const SIGN_MESSAGES: SignMessage[] = [
  {
    id: 0,
    checkpoint: "01 · SPAWN",
    shortLabel: "Spawn",
    title: "Are you ready to explore new worlds?",
    body: "Welcome to PICSEL 2026 — VESIT-MCA & SPICE’s inaugural flagship 24-hour hackathon at VESIT Campus, Mumbai.",
    accent: "#8be23e",
  },
  {
    id: 1,
    checkpoint: "02 · THE VISION",
    shortLabel: "Vision",
    title: "Flagship Engineering, Not Slide Decks.",
    body: "Built for MCA and student innovators ready to leave passive theory behind, architect real systems, and ship live prototypes.",
    accent: "#ffdd59",
  },
  {
    id: 2,
    checkpoint: "03 · THE GATEWAYS",
    shortLabel: "Gateways",
    title: "Three Worlds Await Ahead.",
    body: "Overworld (Real-World Impact), Nether (High-Stakes Systems), and The End (Frontier AI). Scroll once more to step into the Portal Sanctuary.",
    accent: "#4dedf4",
  },
];

const PLACEMENT_CHIPS = [
  { x: -130, y: -42, delay: 0.42 },
  { x: 135, y: -38, delay: 0.44 },
  { x: -165, y: 18, delay: 0.45 },
  { x: 170, y: 22, delay: 0.43 },
  { x: -95, y: 65, delay: 0.46 },
  { x: 100, y: 62, delay: 0.47 },
];

export function WelcomePrelude({
  onEnterPortals,
  onExploreWorlds,
}: WelcomePreludeProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [worldLoaded, setWorldLoaded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeIndexRef = useRef(0);
  const gestureConsumedRef = useRef(false);
  const lastStepTimeRef = useRef(0);
  const handoffLockUntilRef = useRef(0);
  const wheelIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  activeIndexRef.current = activeIndex;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setReducedMotion(prefersReduced);
    const timer = window.setTimeout(
      () => setWorldLoaded(true),
      prefersReduced ? 40 : 620,
    );
    return () => window.clearTimeout(timer);
  }, []);

  // Strict 1-gesture = 1-slide stepping while viewing the Welcome screen
  useEffect(() => {
    const stepSlide = (deltaDir: 1 | -1) => {
      const idx = activeIndexRef.current;
      if (deltaDir > 0) {
        if (idx < SIGN_MESSAGES.length - 1) {
          sound.playClick();
          setDirection(1);
          setActiveIndex(idx + 1);
        } else {
          // Lock momentum for ~950ms so Slide 3 lands cleanly on Portals without overshooting
          const lockUntil = Date.now() + 950;
          handoffLockUntilRef.current = lockUntil;
          document.documentElement.dataset.welcomeHandoffUntil =
            String(lockUntil);
          sound.playPortalWarp();
          onEnterPortals?.();
        }
      } else if (idx > 0) {
        sound.playClick();
        setDirection(-1);
        setActiveIndex(idx - 1);
      }
    };

    const handleWheel = (event: WheelEvent) => {
      const now = Date.now();
      const externalSnapLock = Number(
        document.documentElement.dataset.sectionSnapLockUntil || 0,
      );
      // Absorb trailing trackpad/wheel momentum right after Slide 3 -> Portals or Portals -> Slide 3
      if (now < handoffLockUntilRef.current || now < externalSnapLock) {
        event.preventDefault();
        return;
      }

      // Only intercept when docked at the Welcome screen
      if (window.scrollY > 80) return;

      const idx = activeIndexRef.current;
      const isDown = event.deltaY > 0;
      const isUp = event.deltaY < 0;
      if (!isDown && !isUp) return;

      // Let upward scroll at slide 0 behave normally when already at top
      if (isUp && idx === 0 && window.scrollY === 0) return;

      // Always block native scroll (even tiny 1-3px deltaY!) so Welcome never leaks past Slide 1 or Slide 2
      event.preventDefault();
      if (window.scrollY > 0) {
        window.scrollTo({ top: 0 });
      }

      // Keep resetting idle timer during continuous trackpad momentum of the same gesture
      if (wheelIdleTimerRef.current) {
        clearTimeout(wheelIdleTimerRef.current);
      }
      wheelIdleTimerRef.current = setTimeout(() => {
        gestureConsumedRef.current = false;
      }, 200);

      // Ignore tiny sub-threshold jitter or events belonging to an already-handled gesture
      if (Math.abs(event.deltaY) < 6) return;
      if (gestureConsumedRef.current || now - lastStepTimeRef.current < 600) {
        return;
      }

      gestureConsumedRef.current = true;
      lastStepTimeRef.current = now;
      stepSlide(isDown ? 1 : -1);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (window.scrollY > 80) {
        touchStartYRef.current = null;
        return;
      }
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (Date.now() < handoffLockUntilRef.current) {
        event.preventDefault();
        return;
      }
      if (window.scrollY > 80 || touchStartYRef.current === null) return;
      const currentY = event.touches[0]?.clientY;
      if (currentY === undefined) return;
      const diff = touchStartYRef.current - currentY;
      const idx = activeIndexRef.current;

      if (diff > 36) {
        event.preventDefault();
        touchStartYRef.current = null;
        const now = Date.now();
        if (now - lastStepTimeRef.current >= 600) {
          lastStepTimeRef.current = now;
          stepSlide(1);
        }
      } else if (diff < -36 && idx > 0) {
        event.preventDefault();
        touchStartYRef.current = null;
        const now = Date.now();
        if (now - lastStepTimeRef.current >= 600) {
          lastStepTimeRef.current = now;
          stepSlide(-1);
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (window.scrollY > 80) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
        return;

      const idx = activeIndexRef.current;
      if (
        event.key === "ArrowRight" ||
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        event.key === " "
      ) {
        event.preventDefault();
        const now = Date.now();
        if (now - lastStepTimeRef.current >= 320) {
          lastStepTimeRef.current = now;
          stepSlide(1);
        }
      } else if (
        (event.key === "ArrowLeft" ||
          event.key === "ArrowUp" ||
          event.key === "PageUp") &&
        idx > 0
      ) {
        event.preventDefault();
        const now = Date.now();
        if (now - lastStepTimeRef.current >= 320) {
          lastStepTimeRef.current = now;
          stepSlide(-1);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (wheelIdleTimerRef.current) clearTimeout(wheelIdleTimerRef.current);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onEnterPortals]);

  const current = SIGN_MESSAGES[activeIndex];

  const goToIndex = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(SIGN_MESSAGES.length - 1, nextIndex));
    if (clamped === activeIndex) return;
    sound.playClick();
    setDirection(clamped > activeIndex ? 1 : -1);
    setActiveIndex(clamped);
  };

  const handlePrev = () => {
    if (activeIndex === 0) return;
    sound.playClick();
    setDirection(-1);
    setActiveIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (activeIndex === SIGN_MESSAGES.length - 1) {
      handoffLockUntilRef.current = Date.now() + 950;
      sound.playPortalWarp();
      onEnterPortals?.();
      return;
    }
    sound.playClick();
    setDirection(1);
    setActiveIndex((prev) => prev + 1);
  };

  const handleJumpToWorlds = () => {
    sound.playClick();
    onExploreWorlds?.();
  };

  return (
    <section
      id="welcome"
      aria-label="PICSEL cinematic introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#070a10] pt-8 pb-6 text-white sm:pt-12 sm:pb-8"
    >
      {/* Dedicated Lively Valley Backdrop */}
      <motion.div
        initial={
          reducedMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0.2, scale: 1.05 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.85, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={assetPath("/picsel/welcome-valley.jpg")}
          alt="Lively sunlit Minecraft spawn valley with floating islands and cobblestone terrace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <DimensionParticles dimension="overworld" className="opacity-70" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,16,0.45)_0%,rgba(7,10,16,0.14)_45%,rgba(7,10,16,0.78)_100%)]" />

      {/* Brief Minecraft World Chunk Loading Overlay */}
      <AnimatePresence>
        {!worldLoaded && !reducedMotion && (
          <motion.div
            key="chunk-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0b0e14]/92 backdrop-blur-sm"
          >
            <div className="w-64 rounded-lg border-2 border-black bg-[#151922] p-4 text-center shadow-2xl">
              <span className="block font-pixel text-[10px] tracking-wider text-[#ffdd59]">
                GENERATING WORLD...
              </span>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-sm border border-black bg-[#080a0f]">
                <motion.div
                  initial={{ width: "8%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.56, ease: "easeInOut" }}
                  className="h-full bg-gradient-to-r from-[#5da433] via-[#8be23e] to-[#ffdd59] shadow-[0_0_10px_#8be23e]"
                />
              </div>
              <span className="mt-2 block font-mono text-[9px] uppercase tracking-[0.2em] text-white/55">
                Loading spawn chunks
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Stage: Planted Minecraft Oak Sign + Bottom Pole rising from below */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-4 py-6 sm:px-6">
        <div className="relative flex w-full flex-col items-center">
          {/* Pixel Wood-Chip Burst on Board Placement */}
          {!reducedMotion &&
            PLACEMENT_CHIPS.map((chip, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                initial={{ opacity: 0, x: 0, y: 20, scale: 0.5 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: chip.x,
                  y: chip.y,
                  scale: [0.6, 1.1, 0.3],
                }}
                transition={{
                  duration: 0.55,
                  delay: chip.delay,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute left-1/2 top-1/2 z-30 size-2.5 border border-[#2a1707] bg-[#b7874b]"
              />
            ))}

          {/* Rising Minecraft Oak Sign Plaque + Planted Bottom Pole */}
          <motion.div
            initial={
              reducedMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: "58vh", scale: 0.88 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 275,
              damping: 22,
              delay: reducedMotion ? 0 : 0.25,
            }}
            className="relative w-full"
          >
            {/* Oak Sign Board */}
            <div
              className="relative z-20 w-full overflow-hidden border-[4px] border-[#3d2814] p-6 text-[#1a0e04] shadow-[inset_3px_3px_0_#cfa668,inset_-3px_-3px_0_#6c4c26,0_24px_55px_rgba(0,0,0,0.78)] sm:p-8"
              style={{
                backgroundColor: "#9c7849",
                backgroundImage: `
                  repeating-linear-gradient(90deg,
                    rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 12px,
                    rgba(0,0,0,0.04) 12px, rgba(0,0,0,0.04) 24px,
                    rgba(255,255,255,0.02) 24px, rgba(255,255,255,0.02) 40px
                  ),
                  linear-gradient(180deg,
                    #ab844f 0%, #ab844f 23%, #6e4e26 23%, #6e4e26 25%,
                    #9b7644 25%, #9b7644 48%, #684923 48%, #684923 50%,
                    #a57f4b 50%, #a57f4b 73%, #654621 73%, #654621 75%,
or                    #916d3d 75%, #916d3d 100%
                  )
                `,
              }}
            >
              {/* Sign Header */}
              <div className="mb-4 flex items-center justify-between border-b-2 border-[#4d3214]/45 pb-2.5">
                <span
                  className="border-2 border-[#231306] bg-[#1e1207] px-2.5 py-1 font-pixel text-[9px] tracking-wider"
                  style={{ color: current.accent }}
                >
                  {current.checkpoint}
                </span>
                <span className="font-pixel text-[9px] text-[#281506]">
                  0{activeIndex + 1} / 0{SIGN_MESSAGES.length}
                </span>
              </div>

              {/* Slideable Message Content */}
              <div className="flex min-h-[155px] flex-col justify-center sm:min-h-[165px]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={current.id}
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -36 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                  >
                    <h1 className="font-pixel text-base leading-relaxed text-[#140a02] [text-shadow:0_1px_0_rgba(255,234,196,0.45)] sm:text-xl">
                      {current.title}
                    </h1>
                    <p className="mt-3.5 font-sans text-sm font-semibold leading-6 text-[#1e1005] sm:text-base sm:leading-7">
                      {current.body}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Controls inside Sign: Left/Right Arrows + Portal CTA */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#4d3214]/45 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={activeIndex === 0}
                    aria-label="Previous sign message"
                    className="mc-btn-stone inline-flex size-10 items-center justify-center rounded disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={
                      activeIndex === SIGN_MESSAGES.length - 1
                        ? "Enter portal sanctuary"
                        : "Next sign message"
                    }
                    className="mc-btn-wood inline-flex h-10 items-center justify-center gap-2 rounded px-4 font-pixel text-[10px] uppercase tracking-wider cursor-pointer"
                  >
                    <span>
                      {activeIndex === SIGN_MESSAGES.length - 1
                        ? "Enter Portals"
                        : "Next"}
                    </span>
                    {activeIndex === SIGN_MESSAGES.length - 1 ? (
                      <ArrowDown aria-hidden="true" className="size-3.5" />
                    ) : (
                      <ArrowRight aria-hidden="true" className="size-3.5" />
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleJumpToWorlds}
                  className="mc-btn-dark inline-flex h-10 items-center gap-2 rounded px-4 font-pixel text-[9px] uppercase tracking-wider cursor-pointer sm:text-[10px]"
                >
                  <span>Problem Statements</span>
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Planted Minecraft Oak Signpost Pole reaching straight into the ground */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-full z-10 h-[36vh] w-8 -translate-x-1/2 border-x-[4px] border-[#3d2814] shadow-[0_12px_24px_rgba(0,0,0,0.65)] sm:w-9"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #b58d57 0%, #9b7442 30%, #7d572c 68%, #5e3f1d 100%)",
              }}
            >
              <span className="absolute inset-y-0 left-[30%] w-[2px] bg-[#4d3214]/45" />
              <span className="absolute inset-y-0 left-[68%] w-[2px] bg-[#361f0a]/45" />
              <span className="absolute inset-x-0 top-0 h-3 bg-black/35" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Jewel Bar rising gently after board placement */}
      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.45,
          delay: reducedMotion ? 0 : 0.45,
          ease: "easeOut",
        }}
        className="relative z-20 mx-auto w-full max-w-xl px-4"
      >
        <div className="relative rounded-xl border-2 border-black bg-[#10141c]/92 px-6 py-3 shadow-2xl backdrop-blur-md">
          <div
            aria-hidden="true"
            className="absolute left-[16.666%] right-[16.666%] top-[18px] h-0.5 bg-white/15"
          />
          <div
            aria-hidden="true"
            className="absolute left-[16.666%] top-[18px] h-0.5 bg-gradient-to-r from-[#8be23e] via-[#ffdd59] to-[#4dedf4] transition-all duration-300"
            style={{ width: `${activeIndex * 33.333}%` }}
          />

          <div className="relative grid grid-cols-3 items-start text-center">
            {SIGN_MESSAGES.map((item, idx) => {
              const isReached = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  className="group flex flex-col items-center gap-2 focus-visible:outline-none cursor-pointer"
                >
                  <span
                    className={`size-3.5 rotate-45 border-2 transition-all duration-300 ${
                      isCurrent ? "scale-125" : "scale-100"
                    }`}
                    style={{
                      backgroundColor: isReached ? item.accent : "#181c26",
                      borderColor: isReached
                        ? "#000000"
                        : "rgba(255,255,255,0.28)",
                      boxShadow: isCurrent
                        ? `0 0 12px ${item.accent}`
                        : undefined,
                    }}
                  />
                  <span
                    className={`font-pixel text-[8px] uppercase tracking-wider transition-colors sm:text-[9px] ${
                      isCurrent
                        ? "text-white"
                        : "text-white/55 group-hover:text-white/85"
                    }`}
                  >
                    0{idx + 1} · {item.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
