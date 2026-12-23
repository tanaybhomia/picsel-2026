"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  Code2,
  MapPin,
  Trophy,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { assetPath } from "@/lib/site";
import { sound } from "@/lib/sound";
import { GrassBlockIcon } from "./brand";
import { DimensionParticles } from "./particles";

interface FaqEntry {
  q: string;
  a: string;
}

interface FaqCategory {
  id: string;
  label: string;
  accent: string;
  questions: FaqEntry[];
}

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "general",
    label: "General",
    accent: "#5da433",
    questions: [
      {
        q: "What is PICSEL?",
        a: "PICSEL (Three Worlds. One Big Idea.) is VESIT-MCA and SPICE’s flagship 24-hour Minecraft-themed hackathon built around grounded impact, bold systems, and future-facing innovation.",
      },
      {
        q: "Who can participate?",
        a: "Any undergraduate or postgraduate student across India with a passion for building software or hardware prototypes can apply.",
      },
      {
        q: "What is the event format?",
        a: "PICSEL is an in-person, 24-hour offline hackathon hosted at VESIT Campus, Chembur, Mumbai, culminating in live finalist demos.",
      },
      {
        q: "Where will the event be held?",
        a: "On-campus at Vivekanand Education Society’s Institute of Technology (VESIT), Chembur, Mumbai during the first week of November 2026.",
      },
    ],
  },
  {
    id: "registration",
    label: "Registration",
    accent: "#4dedf4",
    questions: [
      {
        q: "Is there a registration fee?",
        a: "Zero emeralds! Participation in PICSEL is 100% free for all shortlisted squads—meals, swag loot, Wi-Fi, and workspace are all covered.",
      },
      {
        q: "How many members per team?",
        a: "Guild teams can have 2 to 4 builders. Solo applicants can join our community Discord / WhatsApp group once live to team up before kickoff.",
      },
      {
        q: "When do registrations open?",
        a: 'Exact November 2026 dates and registration links are dropping soon—click "Register" in the navbar or spawn beacon to join the alert list.',
      },
    ],
  },
  {
    id: "worlds",
    label: "Worlds & Builds",
    accent: "#c084fc",
    questions: [
      {
        q: "Do we need to build a Minecraft mod?",
        a: "No Minecraft mod required! Overworld, Nether, and The End represent our three problem tracks—build with web, mobile, AI, cloud, or hardware using any stack you love.",
      },
      {
        q: "Can we start coding before kickoff?",
        a: "All code, designs, and commits must be created fresh during the 24-hour sprint window. Open-source libraries, APIs, and boilerplate starters are welcome.",
      },
      {
        q: "Can we switch tracks after spawning?",
        a: "Teams select their primary dimension (Overworld, Nether, or The End) before submitting their architectural lock-in in Phase 02.",
      },
    ],
  },
  {
    id: "prizes",
    label: "Prizes & Bounties",
    accent: "#ffaa00",
    questions: [
      {
        q: "What can winning teams earn?",
        a: "A ₹85,000+ podium cash vault across 1st, 2nd, and 3rd places, ₹15,000+ in special dimensional bounties, custom Minecraft trophies, swag kits, and sponsor cloud credits.",
      },
      {
        q: "Are there special category bounties?",
        a: "Yes! Extra bounties reward Best Texture Pack (UI/UX), Redstone Architecture (Code Quality), Overworld Community Choice, and Best Solo/Duo Speedrunner.",
      },
      {
        q: "Do all finalists receive certificates?",
        a: "Every team that ships and demos a working build receives official VESIT-MCA & SPICE participation or merit certificates.",
      },
    ],
  },
  {
    id: "logistics",
    label: "Event & Logistics",
    accent: "#ff7043",
    questions: [
      {
        q: "What should we bring to VESIT?",
        a: "Bring your laptops, chargers, extension cords if needed, and valid student ID cards. Everything else—Wi-Fi, power desks, meals, and coffee—will be ready on-site.",
      },
      {
        q: "Will meals and rest areas be provided?",
        a: "Yes—lunch, evening snacks, midnight fuel stations, breakfast, and quiet campus rest rooms are arranged across the full 24 hours.",
      },
      {
        q: "Will mentors be around overnight?",
        a: "Industry mentors and alumni engineers will roam the tables during mentor rounds and stay available to unblock your architecture through the night.",
      },
    ],
  },
];

function CategoryIcon({ id }: { id: string }) {
  if (id === "general") return <GrassBlockIcon className="size-4 shrink-0" />;
  if (id === "registration")
    return <Users className="size-4 shrink-0 text-[#4dedf4]" />;
  if (id === "worlds")
    return <Code2 className="size-4 shrink-0 text-[#c084fc]" />;
  if (id === "prizes")
    return <Trophy className="size-4 shrink-0 text-[#ffaa00]" />;
  return <MapPin className="size-4 shrink-0 text-[#ff7043]" />;
}

const ENCHANT_RUNES = [
  { x: -74, y: -38, delay: 0, glyph: "✦" },
  { x: 78, y: -44, delay: 0.5, glyph: "᚛" },
  { x: -58, y: -92, delay: 1.1, glyph: "ᛟ" },
  { x: 64, y: -96, delay: 1.6, glyph: "✧" },
];

export function Faq() {
  const [bookOpen, setBookOpen] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState(
    FAQ_CATEGORIES[0].id,
  );
  const [openQuestionIdx, setOpenQuestionIdx] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();

  const activeCategory =
    FAQ_CATEGORIES.find((cat) => cat.id === activeCategoryId) ??
    FAQ_CATEGORIES[0];

  const handleOpenBook = () => {
    sound.playLevelUp();
    setBookOpen(true);
  };

  const handleCloseBook = () => {
    sound.playClick();
    setBookOpen(false);
  };

  const selectCategory = (catId: string) => {
    sound.playClick();
    setActiveCategoryId(catId);
    setOpenQuestionIdx(0);
  };

  return (
    <section
      id="faq"
      className="relative flex flex-1 flex-col justify-start overflow-hidden border-t border-white/15 bg-[#12161f] pt-[124px] pb-6 sm:pt-[134px] sm:pb-8"
    >
      {/* Simplified Cozy Minecraft Library Backdrop */}
      <Image
        src={assetPath("/picsel/library-bg.jpg")}
        alt="Cozy Minecraft library shelves and hanging lanterns"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/70" />
      {!reducedMotion && (
        <DimensionParticles
          dimension="hub"
          className="pointer-events-none z-[5] opacity-55"
        />
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Consistent Section Header matching Knowledge Library reference */}
        <header className="mx-auto mb-4 sm:mb-5 max-w-2xl text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded border border-white/25 bg-black/70 px-3.5 py-1 backdrop-blur-sm">
            <BookOpen className="size-3.5 text-[#ffdd59]" />
            <span className="font-pixel text-[11px] uppercase tracking-widest text-[#ffdd59]">
              SECTOR 06 · THE KNOWLEDGE LIBRARY
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow-thick tracking-wide leading-tight">
            FAQ
          </h2>
          {!bookOpen && (
            <p className="mt-2 font-sans text-sm sm:text-base leading-relaxed text-white/90 mc-text-shadow">
              Open the Knowledge Book to uncover answers to all your questions
              about PICSEL.
            </p>
          )}
        </header>

        <AnimatePresence mode="wait">
          {!bookOpen ? (
            /* Closed Pedestal State: Centered Enchanting Table with Book */
            <motion.div
              key="closed-enchanting-table"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              className="relative flex w-full flex-1 flex-col items-center justify-center pb-8"
            >
              <button
                type="button"
                onClick={handleOpenBook}
                aria-label="Click the Knowledge Book on the Enchanting Table to open the FAQ guide"
                className="group relative flex flex-col items-center rounded-2xl p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55ff55]"
              >
                {/* Warm Violet + Emerald Enchanting Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(85,255,85,0.28)_0%,rgba(168,85,247,0.24)_48%,transparent_75%)] blur-2xl"
                />

                {/* Subtle Floating Enchantment Runes */}
                {!reducedMotion &&
                  ENCHANT_RUNES.map((rune, idx) => (
                    <motion.span
                      key={idx}
                      aria-hidden="true"
                      animate={{
                        y: [0, -14, 0],
                        opacity: [0.35, 0.9, 0.35],
                      }}
                      transition={{
                        duration: 3.2,
                        delay: rune.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      style={{
                        left: `calc(50% + ${rune.x}px)`,
                        top: `calc(50% + ${rune.y}px)`,
                      }}
                      className="pointer-events-none absolute z-30 font-mono text-sm font-bold text-[#8be23e] drop-shadow-[0_0_8px_rgba(139,226,62,0.9)]"
                    >
                      {rune.glyph}
                    </motion.span>
                  ))}

                {/* Enchanting Table Pedestal + Floating Green Knowledge Book */}
                <div className="relative flex size-52 items-end justify-center sm:size-60">
                  <img
                    src={assetPath("/picsel/enchanting-table-base.png")}
                    alt="Minecraft Enchanting Table pedestal"
                    draggable={false}
                    style={{ imageRendering: "pixelated" }}
                    className="relative z-10 size-full select-none object-contain drop-shadow-[0_22px_40px_rgba(0,0,0,0.85)]"
                  />

                  <motion.img
                    src={assetPath("/picsel/knowledge-book.png")}
                    alt="Minecraft Knowledge Book hovering over the Enchanting Table"
                    draggable={false}
                    style={{ imageRendering: "pixelated" }}
                    animate={reducedMotion ? undefined : { y: [0, -9, 0] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute left-1/2 -top-2 z-20 size-26 -translate-x-1/2 select-none object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.75)] sm:-top-3 sm:size-30"
                  />
                </div>
              </button>

              <button
                type="button"
                onClick={handleOpenBook}
                className="mc-btn-wood mt-3 inline-flex items-center gap-2 rounded-xs px-7 py-2.5 font-pixel text-xs tracking-wider shadow-xl"
              >
                <span>OPEN KNOWLEDGE BOOK</span>
                <span aria-hidden="true">&gt;</span>
              </button>
            </motion.div>
          ) : (
            /* Vanilla Minecraft Double-Page Book & Quill / Written Book UI */
            <motion.div
              key="open-faq-book"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative my-auto flex w-full max-w-[960px] flex-col items-center"
            >
              {/* Crisp Dark-Brown Pixel Book Cover */}
              <div className="relative w-full rounded-sm border-[4px] border-[#241307] bg-[#693c1b] p-2 shadow-[inset_2px_2px_0_#9b6335,inset_-2px_-2px_0_#40230c,0_26px_70px_rgba(0,0,0,0.85)] sm:p-2.5">
                <div className="relative grid min-h-[430px] border-2 border-[#3b230f] bg-[#fbf7ec] text-[#1a1612] sm:min-h-[470px] md:grid-cols-2">
                  {/* Mid-Left Edge Page Turn Arrow */}
                  <button
                    type="button"
                    onClick={() => {
                      const cur = FAQ_CATEGORIES.findIndex(
                        (c) => c.id === activeCategory.id,
                      );
                      const prev =
                        (cur - 1 + FAQ_CATEGORIES.length) %
                        FAQ_CATEGORIES.length;
                      selectCategory(FAQ_CATEGORIES[prev].id);
                    }}
                    aria-label="Previous FAQ chapter"
                    className="hidden md:flex absolute left-1.5 top-1/2 z-20 -translate-y-1/2 items-center justify-center p-1 text-lg text-[#b39b78] transition-colors hover:text-[#4e341d]"
                  >
                    ◄
                  </button>

                  {/* Mid-Right Edge Page Turn Arrow (matching vanilla Minecraft book UI) */}
                  <button
                    type="button"
                    onClick={() => {
                      const cur = FAQ_CATEGORIES.findIndex(
                        (c) => c.id === activeCategory.id,
                      );
                      const next = (cur + 1) % FAQ_CATEGORIES.length;
                      selectCategory(FAQ_CATEGORIES[next].id);
                    }}
                    aria-label="Next FAQ chapter"
                    className="hidden md:flex absolute right-1.5 top-1/2 z-20 -translate-y-1/2 items-center justify-center p-1 text-lg text-[#b39b78] transition-colors hover:text-[#4e341d]"
                  >
                    ►
                  </button>

                  {/* LEFT PAGE: Plain Parchment Chapters List */}
                  <div className="relative flex flex-col justify-between border-b-2 border-[#bfa479] bg-[#fbf7ec] px-7 py-5 sm:px-10 sm:py-6 md:border-b-0 md:border-r-2 md:shadow-[inset_-14px_0_20px_rgba(120,85,45,0.1)]">
                    <div>
                      <div className="mb-5 text-center font-pixel text-[10px] sm:text-[11px] text-[#baa68b]">
                        Page 1 of {FAQ_CATEGORIES.length}
                      </div>

                      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#7e6a4f]">
                        Knowledge Index
                      </p>

                      <div className="space-y-1.5">
                        {FAQ_CATEGORIES.map((category, idx) => {
                          const isSelected = category.id === activeCategory.id;
                          return (
                            <button
                              key={category.id}
                              type="button"
                              onClick={() => selectCategory(category.id)}
                              aria-pressed={isSelected}
                              className={`flex w-full items-center justify-between px-2.5 py-2.5 text-left transition-colors ${
                                isSelected
                                  ? "bg-[#e8f4e2] text-[#1c6b1c]"
                                  : "text-[#1e1913] hover:bg-[#f2ead6]"
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className={`font-pixel text-[10px] ${
                                    isSelected
                                      ? "text-[#1e7b1d]"
                                      : "text-transparent"
                                  }`}
                                >
                                  ▶
                                </span>
                                <CategoryIcon id={category.id} />
                                <span className="font-sans text-sm sm:text-base font-bold">
                                  {category.label}
                                </span>
                              </span>
                              <span className="font-mono text-xs text-[#8f7b5d]">
                                p.{idx + 1}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Centered Pixel Quill Mark (like vanilla Book & Quill bottom page mark) */}
                    <div className="mt-4 flex items-center justify-between pt-2 md:justify-center">
                      <button
                        type="button"
                        onClick={() => {
                          const cur = FAQ_CATEGORIES.findIndex(
                            (c) => c.id === activeCategory.id,
                          );
                          const prev =
                            (cur - 1 + FAQ_CATEGORIES.length) %
                            FAQ_CATEGORIES.length;
                          selectCategory(FAQ_CATEGORIES[prev].id);
                        }}
                        className="font-pixel text-xs text-[#7e6a4f] md:hidden"
                      >
                        ◄ PREV
                      </button>
                      <svg
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        className="size-4 text-[#cbb89b]"
                      >
                        <path
                          fill="currentColor"
                          d="M11 1l4 4-8 8H3v-4l8-8zm-6 9v2h2l6-6-2-2-6 6z"
                        />
                      </svg>
                      <span className="w-12 md:hidden" />
                    </div>
                  </div>

                  {/* RIGHT PAGE: Plain Parchment Q&A Entries */}
                  <div className="relative flex flex-col justify-between bg-[#fbf7ec] px-7 py-5 sm:px-10 sm:py-6 md:shadow-[inset_14px_0_20px_rgba(120,85,45,0.1)]">
                    <div>
                      <div className="relative mb-5 flex items-center justify-center">
                        <span className="font-pixel text-[10px] sm:text-[11px] text-[#baa68b]">
                          Page{" "}
                          {FAQ_CATEGORIES.findIndex(
                            (c) => c.id === activeCategory.id,
                          ) + 1}{" "}
                          of {FAQ_CATEGORIES.length}
                        </span>
                        <button
                          type="button"
                          onClick={handleCloseBook}
                          aria-label="Close Knowledge Book"
                          className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[#5c5142] transition-colors hover:text-black"
                        >
                          <X className="size-4" />
                        </button>
                      </div>

                      <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-[#1c6b1c]">
                        {activeCategory.label}
                      </h3>

                      <div className="divide-y divide-[#e8dec5]">
                        {activeCategory.questions.map((item, idx) => {
                          const isOpen = openQuestionIdx === idx;
                          return (
                            <div key={item.q}>
                              <button
                                type="button"
                                onClick={() => {
                                  sound.playClick();
                                  setOpenQuestionIdx(isOpen ? null : idx);
                                }}
                                aria-expanded={isOpen}
                                className="flex w-full items-center justify-between gap-3 py-3 text-left transition-colors hover:text-[#1c6b1c]"
                              >
                                <span className="font-sans text-sm sm:text-base font-bold leading-snug text-[#1a1612]">
                                  {item.q}
                                </span>
                                <ChevronDown
                                  className={`size-4 shrink-0 text-[#8a7558] transition-transform duration-200 ${
                                    isOpen ? "rotate-180 text-[#1c6b1c]" : ""
                                  }`}
                                />
                              </button>

                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    <p className="pb-3.5 pr-4 font-sans text-xs sm:text-sm leading-relaxed text-[#463b2d]">
                                      {item.a}
                                    </p>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Centered Pixel Quill Mark */}
                    <div className="mt-4 flex items-center justify-between pt-2 md:justify-center">
                      <span className="w-12 md:hidden" />
                      <svg
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        className="size-4 text-[#cbb89b]"
                      >
                        <path
                          fill="currentColor"
                          d="M11 1l4 4-8 8H3v-4l8-8zm-6 9v2h2l6-6-2-2-6 6z"
                        />
                      </svg>
                      <button
                        type="button"
                        onClick={() => {
                          const cur = FAQ_CATEGORIES.findIndex(
                            (c) => c.id === activeCategory.id,
                          );
                          const next = (cur + 1) % FAQ_CATEGORIES.length;
                          selectCategory(FAQ_CATEGORIES[next].id);
                        }}
                        className="font-pixel text-xs text-[#7e6a4f] md:hidden"
                      >
                        NEXT ►
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vanilla Minecraft Green Button centered below the Open Book (matching Sign button) */}
              <button
                type="button"
                onClick={handleCloseBook}
                className="mt-4 border-2 border-[#0e3e0d] bg-gradient-to-b from-[#2ca32b] to-[#1e7b1d] px-14 py-2.5 font-pixel text-xs tracking-wider text-white shadow-[inset_2px_2px_0_rgba(255,255,255,0.35),inset_-2px_-2px_0_rgba(0,0,0,0.4),0_4px_14px_rgba(0,0,0,0.6)] transition-all hover:brightness-110 active:translate-y-0.5"
              >
                Done
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
