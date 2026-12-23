"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { assetPath } from "@/lib/site";
import { sound } from "@/lib/sound";

type SponsorTier = "gold" | "silver" | "bronze";

interface ChestSlotItem {
  id: string;
  shortLabel: string;
  name: string;
  tier: SponsorTier;
  tierTitle: string;
  index: number;
  stackCount: number;
  tagline: string;
  enchantment: string;
  about: string;
  perks: string[];
  websiteUrl: string;
  websiteLabel: string;
}

const GOLD_SLOTS: ChestSlotItem[] = [
  {
    id: "gold-1",
    shortLabel: "REDSTONE CLOUD",
    name: "Redstone Cloud",
    tier: "gold",
    tierTitle: "TIER I · GOLD SPONSOR",
    index: 0,
    stackCount: 64,
    tagline: "Serverless GPU Clusters & Edge Compute",
    enchantment: "Enchantment: Infinite Compute IV",
    about:
      "Redstone Cloud powers AI-native developer workflows with instant GPU clusters, low-latency inference endpoints, and zero-config preview environments.",
    perks: [
      "+ $500 GPU Compute Credits per finalist team",
      "+ Live Cloud Architecture mentorship at Overworld & Nether",
    ],
    websiteUrl: "https://example.com/?sponsor=redstone-cloud",
    websiteLabel: "redstonecloud.example",
  },
  {
    id: "gold-2",
    shortLabel: "VOXEL DB",
    name: "VoxelDB",
    tier: "gold",
    tierTitle: "TIER I · GOLD SPONSOR",
    index: 1,
    stackCount: 64,
    tagline: "Distributed Vector & Real-Time State Engine",
    enchantment: "Enchantment: Sub-Millisecond Query III",
    about:
      "VoxelDB is a multi-region distributed database built for high-throughput apps, combining hybrid vector search with real-time multiplayer state sync.",
    perks: [
      "+ Unlimited Pro Sandboxes for all PICSEL builders",
      "+ $300 Best Database Architecture bounty",
    ],
    websiteUrl: "https://example.com/?sponsor=voxel-db",
    websiteLabel: "voxeldb.example",
  },
  {
    id: "gold-3",
    shortLabel: "CRAFTFORGE AI",
    name: "CraftForge AI",
    tier: "gold",
    tierTitle: "TIER I · GOLD SPONSOR",
    index: 2,
    stackCount: 64,
    tagline: "Agentic Evaluation & Model Routing SDK",
    enchantment: "Enchantment: Precision Eval V",
    about:
      "CraftForge AI gives engineering teams unified model routing, structured eval suites, and live trace observability from prototype through production.",
    perks: [
      "+ Free API Gateway Quota during the 36-hour sprint",
      "+ Fast-track engineering interviews for top finishers",
    ],
    websiteUrl: "https://example.com/?sponsor=craftforge-ai",
    websiteLabel: "craftforge.example",
  },
];

const SILVER_SLOTS: ChestSlotItem[] = [
  {
    id: "silver-1",
    shortLabel: "NETHERNET",
    name: "NetherNet",
    tier: "silver",
    tierTitle: "TIER II · SILVER SPONSOR",
    index: 0,
    stackCount: 32,
    tagline: "Global Edge Routing & Zero-Trust Tunneling",
    enchantment: "Enchantment: Low-Ping Warp II",
    about:
      "NetherNet secures webhooks, internal APIs, and distributed microservices across 90+ global edge nodes with sub-15ms routing.",
    perks: [
      "+ Pro Tunneling & Custom Domains for hackathon demos",
      "+ Dedicated API security clinic on Day 1",
    ],
    websiteUrl: "https://example.com/?sponsor=nethernet",
    websiteLabel: "nethernet.example",
  },
  {
    id: "silver-2",
    shortLabel: "BLOCKSMITH",
    name: "BlockSmith",
    tier: "silver",
    tierTitle: "TIER II · SILVER SPONSOR",
    index: 1,
    stackCount: 32,
    tagline: "Deterministic Builds & Container Registry",
    enchantment: "Enchantment: Fast Forge II",
    about:
      "BlockSmith eliminates flaky builds with hermetic CI runners, instant layer caching, and signed container deployments.",
    perks: [
      "+ 10,000 free parallel build minutes per squad",
      "+ Limited-edition pixel hardware sticker drops",
    ],
    websiteUrl: "https://example.com/?sponsor=blocksmith",
    websiteLabel: "blocksmith.example",
  },
  {
    id: "silver-3",
    shortLabel: "PISTONPAY",
    name: "PistonPay",
    tier: "silver",
    tierTitle: "TIER II · SILVER SPONSOR",
    index: 2,
    stackCount: 32,
    tagline: "Developer Billing & Usage Metering APIs",
    enchantment: "Enchantment: Instant Checkout II",
    about:
      "PistonPay lets SaaS and AI startups launch usage-based billing, metered webhooks, and compliant invoicing in five lines of code.",
    perks: [
      "+ Sandbox Fintech Test Kit + Stripe-free test cards",
      "+ FinTech Best UX special mention swag chest",
    ],
    websiteUrl: "https://example.com/?sponsor=pistonpay",
    websiteLabel: "pistonpay.example",
  },
  {
    id: "silver-4",
    shortLabel: "ENDERAUTH",
    name: "EnderAuth",
    tier: "silver",
    tierTitle: "TIER II · SILVER SPONSOR",
    index: 3,
    stackCount: 32,
    tagline: "Passkey Authentication & Fine-Grained RBAC",
    enchantment: "Enchantment: Shield Wall II",
    about:
      "EnderAuth drops passwordless WebAuthn passkeys, organization SSO, and role-based permissions straight into modern web apps.",
    perks: [
      "+ 50,000 monthly active users free for 12 months",
      "+ Live Auth & Security review before judging",
    ],
    websiteUrl: "https://example.com/?sponsor=enderauth",
    websiteLabel: "enderauth.example",
  },
];

const BRONZE_ITEMS: Array<{
  shortLabel: string;
  name: string;
  tagline: string;
  about: string;
  perk: string;
  slug: string;
}> = [
  {
    shortLabel: "TRCH",
    name: "TorchUI",
    tagline: "Accessible Pixel & React Component Kit",
    about:
      "Open-source accessible UI primitives and game-inspired design tokens built for rapid frontend prototyping.",
    perk: "+ Pro Theme Pack unlock codes for all teams",
    slug: "torchui",
  },
  {
    shortLabel: "PICK",
    name: "PickaxeJS",
    tagline: "Zero-Overhead TypeScript Monorepo CLI",
    about:
      "Blazing-fast task graph runner that keeps TypeScript workspaces, linters, and test suites synced in milliseconds.",
    perk: "+ Sponsor Swag Bags & mechanical keycaps",
    slug: "pickaxejs",
  },
  {
    shortLabel: "ANVL",
    name: "AnvilOps",
    tagline: "One-Click Postgres Branching",
    about:
      "Spin up copy-on-write PostgreSQL preview branches for every pull request without duplicating seed storage.",
    perk: "+ 6 months Pro DB branching for participants",
    slug: "anvilops",
  },
  {
    shortLabel: "POTN",
    name: "PotionLab",
    tagline: "Synthetics & API Load Testing",
    about:
      "Script realistic browser and API load tests in plain TypeScript and catch regressions before demo day.",
    perk: "+ Free Stress-Test Benchmark runs during finals",
    slug: "potionlab",
  },
  {
    shortLabel: "CMPS",
    name: "CompassMap",
    tagline: "Open Vector Maps & Geo-Routing",
    about:
      "Developer-friendly vector tile APIs and lightweight indoor/outdoor routing engines for civic tech builders.",
    perk: "+ 1M free Map Tile & Geocoding calls",
    slug: "compassmap",
  },
  {
    shortLabel: "LNTN",
    name: "LanternSec",
    tagline: "Secret Scanning & SBOM Guard",
    about:
      "Automated dependency auditing and commit secret detection that keeps hackathon repos leak-free.",
    perk: "+ Priority security badges & merch pack",
    slug: "lanternsec",
  },
  {
    shortLabel: "MKIT",
    name: "MineKit",
    tagline: "Local WebSocket Multiplayer Relay",
    about:
      "Drop-in real-time presence, cursor sync, and shared canvas state for collaborative web apps.",
    perk: "+ Unlimited Hackathon Relay Channels",
    slug: "minekit",
  },
  {
    shortLabel: "BIOM",
    name: "BiomeDB",
    tagline: "Edge SQLite Replication Toolkit",
    about:
      "Replicate embedded SQLite databases close to users with automatic conflict-free reads and snapshots.",
    perk: "+ Early-access Edge Pro Starter credits",
    slug: "biomedb",
  },
  {
    shortLabel: "PRTL",
    name: "PortalCLI",
    tagline: "Terminal Workflows & Log Streaming",
    about:
      "Unified terminal multiplexer and structured log tailing utility built for shipping under hackathon deadlines.",
    perk: "+ Community Fuel & Midnight Coffee Sponsor",
    slug: "portalcli",
  },
];

const BRONZE_SLOTS: ChestSlotItem[] = BRONZE_ITEMS.map((entry, idx) => ({
  id: `bronze-${idx + 1}`,
  shortLabel: entry.shortLabel,
  name: entry.name,
  tier: "bronze",
  tierTitle: "TIER III · COMMUNITY ALLY",
  index: idx,
  stackCount: 16,
  tagline: entry.tagline,
  enchantment: "Enchantment: Builder Boost I",
  about: entry.about,
  perks: [entry.perk, "+ Listed in PICSEL Loot Hall of Allies"],
  websiteUrl: `https://example.com/?sponsor=${entry.slug}`,
  websiteLabel: `${entry.slug}.example`,
}));

const ALL_SPONSORS: ChestSlotItem[] = [
  ...GOLD_SLOTS,
  ...SILVER_SLOTS,
  ...BRONZE_SLOTS,
];

const TOTAL_CHEST_FRAMES = 17; // frames 0..16 extracted cleanly from Xmas_Chest.gif

const TIER_STYLES: Record<
  SponsorTier,
  { nameColor: string; badgeClass: string; borderGlow: string }
> = {
  gold: {
    nameColor: "text-[#ffaa00]",
    badgeClass: "border-[#ffaa00]/55 bg-[#ffaa00]/15 text-[#ffd700]",
    borderGlow: "shadow-[inset_0_0_0_2px_#ffaa00]",
  },
  silver: {
    nameColor: "text-[#55ffff]",
    badgeClass: "border-[#55ffff]/50 bg-[#55ffff]/15 text-[#a5f3fc]",
    borderGlow: "shadow-[inset_0_0_0_2px_#55ffff]",
  },
  bronze: {
    nameColor: "text-[#ff9b54]",
    badgeClass: "border-[#ff9b54]/50 bg-[#ff9b54]/15 text-[#fdba74]",
    borderGlow: "shadow-[inset_0_0_0_2px_#d97736]",
  },
};

function TierOreIcon({
  tier,
  index = 0,
  large = false,
}: {
  tier: SponsorTier;
  index?: number;
  large?: boolean;
}) {
  if (tier === "gold") {
    return (
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className={`${large ? "size-12 sm:size-14" : "size-14 sm:size-16"} shrink-0`}
      >
        <path d="M3 10l3-5h7l-3 5H3z" fill="#a86400" />
        <path d="M4 9l2.5-4h6l-2.5 4H4z" fill="#ffd700" />
        <rect x="6" y="5" width="4" height="2" fill="#fff29c" />
        <path d="M3 10h7v2H3v-2zm7 0l3-5v2l-3 5v-2z" fill="#d48800" />
      </svg>
    );
  }

  if (tier === "silver") {
    return (
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className={`${large ? "size-11 sm:size-12" : "size-11 sm:size-12"} shrink-0`}
      >
        <path d="M3 10l3-5h7l-3 5H3z" fill="#64748b" />
        <path d="M4 9l2.5-4h6l-2.5 4H4z" fill="#e2e8f0" />
        <rect x="6" y="5" width="4" height="2" fill="#ffffff" />
        <path d="M3 10h7v2H3v-2zm7 0l3-5v2l-3 5v-2z" fill="#94a3b8" />
      </svg>
    );
  }

  // Tier 3 alternating Copper / Redstone / Lapis ores
  const palette =
    index % 3 === 0
      ? { dark: "#854d27", main: "#d97736", light: "#fbbf8f" }
      : index % 3 === 1
        ? { dark: "#1e3a8a", main: "#2563eb", light: "#60a5fa" }
        : { dark: "#7f1d1d", main: "#dc2626", light: "#f87171" };

  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`${large ? "size-10 sm:size-11" : "size-5 sm:size-6"} shrink-0`}
    >
      <rect x="4" y="4" width="8" height="8" fill={palette.dark} />
      <rect x="5" y="5" width="6" height="6" fill={palette.main} />
      <rect x="5" y="5" width="3" height="2" fill={palette.light} />
    </svg>
  );
}

/**
 * Plays the exact 17-frame lid opening/closing sequence extracted from Xmas_Chest.gif
 * using a single preloaded horizontal spritesheet (zero flicker, zero jerk).
 */
function XmasChestSprite({ isOpen }: { isOpen: boolean }) {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const target = isOpen ? TOTAL_CHEST_FRAMES - 1 : 0;
    if (frameIndex === target) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      setFrameIndex(target);
      return;
    }

    const timer = window.setInterval(() => {
      setFrameIndex((prev) => {
        if (prev < target) return prev + 1;
        if (prev > target) return prev - 1;
        return prev;
      });
    }, 34);

    return () => window.clearInterval(timer);
  }, [frameIndex, isOpen]);

  return (
    <motion.div
      animate={{ scale: isOpen ? 1.05 : 3.95 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "center center" }}
      className="relative flex items-center justify-center will-change-transform"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2 rounded-full blur-2xl transition-opacity duration-500 ${
          isOpen ? "bg-[#ffdd59]/35 opacity-100" : "bg-[#ff5722]/20 opacity-75"
        }`}
      />
      <div
        role="img"
        aria-label={
          isOpen
            ? "Opened Minecraft Sponsor Loot Chest"
            : "Closed Minecraft Sponsor Loot Chest"
        }
        style={{
          backgroundImage: `url(${assetPath("/picsel/chest-spritesheet.png")})`,
          backgroundSize: `${TOTAL_CHEST_FRAMES * 100}% 100%`,
          backgroundPosition: `${(frameIndex / (TOTAL_CHEST_FRAMES - 1)) * 100}% 0%`,
          backgroundRepeat: "no-repeat",
          imageRendering: "pixelated",
        }}
        className="relative z-10 size-18 sm:size-20 drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
      />
    </motion.div>
  );
}

function SponsorLoreDialog({
  sponsor,
  onClose,
  onNavigate,
}: {
  sponsor: ChestSlotItem;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}) {
  const tierStyle = TIER_STYLES[sponsor.tier];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.stopPropagation();
        onNavigate(-1);
      } else if (event.key === "ArrowRight") {
        event.stopPropagation();
        onNavigate(1);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [onClose, onNavigate]);

  return (
    <motion.div
      key="sponsor-lore-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sponsor-lore-title"
      className="fixed inset-0 z-[130] flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
    >
      {/* Classic Minecraft Dark-Purple Enchanted Item Tooltip Card */}
      <motion.div
        key={sponsor.id}
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-sm border-[3px] border-[#06000a] bg-[#100010]/[0.97] p-5 sm:p-6 shadow-[inset_0_0_0_2px_#5000ff,0_30px_80px_rgba(0,0,0,0.88)]"
      >
        {/* Top Item Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#5000ff]/40 pb-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`relative flex size-16 shrink-0 items-center justify-center bg-[#8b8b8b] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] ${tierStyle.borderGlow}`}
            >
              <TierOreIcon tier={sponsor.tier} index={sponsor.index} large />
              <span className="absolute bottom-0.5 right-1 font-pixel text-[10px] text-white mc-text-shadow">
                {sponsor.stackCount}
              </span>
            </div>

            <div>
              <span
                className={`mb-1 inline-block rounded-sm border px-2 py-0.5 font-pixel text-[9px] tracking-wider ${tierStyle.badgeClass}`}
              >
                {sponsor.tierTitle}
              </span>
              <h3
                id="sponsor-lore-title"
                className={`font-pixel text-lg sm:text-xl tracking-wide mc-text-shadow ${tierStyle.nameColor}`}
              >
                {sponsor.name}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-white/75">
                {sponsor.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sponsor details"
            className="mc-btn-stone flex size-8 shrink-0 items-center justify-center rounded-sm text-white/85 hover:text-white cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Italic Enchantment & About Lore */}
        <div className="space-y-3.5 py-4">
          <p className="font-mono text-xs italic text-[#b97cff]">
            {sponsor.enchantment}
          </p>

          <div>
            <span className="mb-1 block font-pixel text-[10px] tracking-wider text-white/55">
              ABOUT THIS ALLY
            </span>
            <p className="font-sans text-sm leading-relaxed text-white/90">
              {sponsor.about}
            </p>
          </div>

          <div className="rounded-sm border border-[#55ff55]/25 bg-[#09180c]/70 px-3.5 py-2.5">
            <span className="mb-1.5 block font-pixel text-[10px] tracking-wider text-[#8be23e]">
              LOOT ATTRIBUTES
            </span>
            <ul className="space-y-1">
              {sponsor.perks.map((perk) => (
                <li
                  key={perk}
                  className="font-mono text-xs leading-snug text-[#55ff55]"
                >
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Bar: Website Link + Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#5000ff]/40 pt-4">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Previous sponsor"
              className="mc-btn-stone flex size-9 items-center justify-center rounded-sm cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Next sponsor"
              className="mc-btn-stone flex size-9 items-center justify-center rounded-sm cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
            <span className="ml-1.5 hidden sm:inline font-mono text-[11px] text-white/55">
              {sponsor.websiteLabel}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="mc-btn-stone rounded-sm px-3.5 py-2 font-pixel text-[10px] tracking-wider cursor-pointer"
            >
              CLOSE
            </button>
            <a
              href={sponsor.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="mc-btn-wood inline-flex items-center gap-1.5 rounded-sm px-4 py-2 font-pixel text-[10px] tracking-wider text-white cursor-pointer"
            >
              <span>VISIT SITE</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Sponsors() {
  const [chestOpen, setChestOpen] = useState(false);
  const [selectedSponsor, setSelectedSponsor] = useState<ChestSlotItem | null>(
    null,
  );

  useEffect(() => {
    const handleStep = (event: Event) => {
      const action = (event as CustomEvent<"open" | "close">).detail;
      if (action === "open") {
        sound.playLevelUp();
        setChestOpen(true);
      } else if (action === "close") {
        sound.playClick();
        setSelectedSponsor(null);
        setChestOpen(false);
      }
    };
    window.addEventListener("picsel-sponsors-chest", handleStep);
    return () =>
      window.removeEventListener("picsel-sponsors-chest", handleStep);
  }, []);

  const toggleChest = () => {
    if (chestOpen) {
      sound.playClick();
      setSelectedSponsor(null);
      setChestOpen(false);
    } else {
      sound.playLevelUp();
      setChestOpen(true);
    }
  };

  const openSponsorLore = (item: ChestSlotItem) => {
    sound.playXpOrb();
    setSelectedSponsor(item);
  };

  const navigateSponsor = (direction: -1 | 1) => {
    if (!selectedSponsor) return;
    sound.playClick();
    const currentIndex = ALL_SPONSORS.findIndex(
      (s) => s.id === selectedSponsor.id,
    );
    const nextIndex =
      (currentIndex + direction + ALL_SPONSORS.length) % ALL_SPONSORS.length;
    setSelectedSponsor(ALL_SPONSORS[nextIndex]);
  };

  return (
    <section
      id="sponsors"
      data-chest-open={chestOpen ? "true" : "false"}
      className="relative flex flex-1 flex-col justify-start overflow-hidden border-t border-white/15 bg-[#1e2739] pt-[132px] pb-4 sm:pt-[148px] sm:pb-5"
    >
      <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-35" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Consistent Section Header matching Problem Statements top offset & rhythm */}
        <header className="mx-auto mb-3.5 sm:mb-4 max-w-3xl text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded bg-[#233047]/90 border border-white/20 px-3.5 py-1">
            <Sparkles className="size-3.5 text-[#ffdd59]" />
            <span className="font-pixel text-[11px] uppercase tracking-widest text-[#ffdd59]">
              SECTOR 03 · PARTNER LOOT CHEST
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            SPONSORS &amp; ALLIES
          </h2>
        </header>

        {/* Stage Area: Closed chest centers in the middle of the stage; glides down to bottom dock when opened */}
        <div className="relative flex w-full flex-1 flex-col items-center justify-center pb-24 sm:pb-28">
          <AnimatePresence>
            {chestOpen && (
              <motion.div
                key="thrown-loot-gui"
                initial={{ opacity: 0, y: 150, scale: 0.42 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 140, scale: 0.42 }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[660px] sm:max-w-[720px] origin-bottom rounded-sm border-2 border-black bg-[#c6c6c6] p-4 shadow-[inset_3px_3px_0_#ffffff,inset_-3px_-3px_0_#555555,0_26px_65px_rgba(0,0,0,0.65)] sm:p-5"
              >
                {/* Clean Minecraft Chest Title */}
                <div className="mb-2.5 flex items-center justify-between px-0.5">
                  <span className="font-pixel text-sm sm:text-base text-[#3f3f3f]">
                    Large Chest
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#555555]">
                    CLICK ANY SLOT TO INSPECT
                  </span>
                </div>

                {/* TIER 1: GOLD SPONSORS — 3 prominent symmetrical bays */}
                <div className="mb-3">
                  <span className="mb-1.5 block px-0.5 font-pixel text-[11px] sm:text-xs text-[#7a4b00]">
                    GOLD SPONSORS
                  </span>
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    {GOLD_SLOTS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openSponsorLore(item)}
                        className="relative flex h-[150px] sm:h-[176px] flex-col items-center justify-center gap-2 bg-[#8b8b8b] p-3 text-center shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] transition-colors hover:bg-[#9c9c9c] cursor-pointer"
                      >
                        <TierOreIcon tier="gold" />
                        <span className="font-pixel text-[11px] sm:text-xs text-white mc-text-shadow leading-snug">
                          {item.shortLabel}
                        </span>
                        <span className="font-mono text-[10px] text-[#fff1b8] truncate max-w-full">
                          {item.websiteLabel}
                        </span>
                        <span className="absolute bottom-1.5 right-2.5 font-pixel text-xs text-white mc-text-shadow">
                          {item.stackCount}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* TIER 2: SILVER SPONSORS — 4 larger symmetrical bays */}
                <div className="mb-3">
                  <span className="mb-1.5 block px-0.5 font-pixel text-[11px] sm:text-xs text-[#334155]">
                    SILVER SPONSORS
                  </span>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                    {SILVER_SLOTS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openSponsorLore(item)}
                        className="relative flex h-[96px] sm:h-[112px] flex-col items-center justify-center gap-1.5 bg-[#8b8b8b] p-2.5 text-center shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] transition-colors hover:bg-[#9c9c9c] cursor-pointer"
                      >
                        <TierOreIcon tier="silver" />
                        <span className="font-pixel text-[10px] sm:text-[11px] text-white mc-text-shadow leading-tight">
                          {item.shortLabel}
                        </span>
                        <span className="absolute bottom-1 right-2 font-pixel text-[10px] text-white mc-text-shadow">
                          {item.stackCount}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* TIER 3: BRONZE SPONSORS — 9 smaller symmetrical 1x1 chest row slots */}
                <div>
                  <span className="mb-1.5 block px-0.5 font-pixel text-[11px] sm:text-xs text-[#6d3816]">
                    BRONZE SPONSORS
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-9 sm:gap-1.5">
                    {BRONZE_SLOTS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openSponsorLore(item)}
                        aria-label={`${item.name} — ${item.tagline}`}
                        title={`${item.name} — Click to inspect`}
                        className="relative flex aspect-square flex-col items-center justify-center bg-[#8b8b8b] p-1 shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] transition-colors hover:bg-[#9c9c9c] cursor-pointer"
                      >
                        <TierOreIcon tier="bronze" index={idx} />
                        <span className="mt-0.5 font-pixel text-[7px] text-[#f3f4f6] mc-text-shadow">
                          {item.shortLabel}
                        </span>
                        <span className="absolute bottom-0.5 right-1 font-pixel text-[8px] text-white mc-text-shadow">
                          {item.stackCount}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive Xmas_Chest.gif Sprite: centered inside stage when closed, glides to bottom dock when open */}
          <motion.button
            type="button"
            onClick={toggleChest}
            initial={false}
            animate={
              chestOpen
                ? { top: "calc(100% - 104px)", y: "0%" }
                : { top: "44%", y: "-50%" }
            }
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            title={
              chestOpen
                ? "Click to close sponsor chest"
                : "Scroll down or click chest to open"
            }
            className="absolute left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer focus-visible:outline-none will-change-transform"
          >
            <XmasChestSprite isOpen={chestOpen} />
            <motion.span
              animate={{ y: chestOpen ? 0 : 104 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-[#ffdd59]/45 bg-[#161e2e]/90 px-3.5 py-1 font-pixel text-[10px] sm:text-[11px] tracking-wider text-[#ffdd59] shadow-lg"
            >
              {!chestOpen && <ChevronDown className="size-3.5 shrink-0" />}
              {chestOpen
                ? "LOOT UNPACKED · SCROLL DOWN FOR PRIZES"
                : "SCROLL DOWN OR CLICK CHEST TO OPEN"}
            </motion.span>
          </motion.button>
        </div>
      </div>

      {/* Enchanted Item Lore Inspector Modal */}
      <AnimatePresence>
        {selectedSponsor && (
          <SponsorLoreDialog
            sponsor={selectedSponsor}
            onClose={() => {
              sound.playClick();
              setSelectedSponsor(null);
            }}
            onNavigate={navigateSponsor}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
