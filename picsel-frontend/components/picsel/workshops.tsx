"use client";

import { motion } from "framer-motion";
import { BookOpen, Cpu, Sparkles, Terminal, Users, Wand2 } from "lucide-react";
import React from "react";
import { sound } from "@/lib/sound";

const WORKSHOPS = [
  {
    title: "The Enchanting Table: Autonomous Agent Swarms",
    category: "Artificial Intelligence",
    icon: "🔮",
    level: "Advanced",
    mentor: "Deep Learning Engineer & VESIT Alumni",
    timing: "Day 1 · 02:00 PM",
    desc: "Master multi-agent orchestration, function tool-calling, and autonomous validation loops using modern LLM APIs.",
    topics: [
      "LangGraph / AutoGen",
      "Embeddings & Memory Chains",
      "Agent Evaluation",
    ],
  },
  {
    title: "The Brewing Stand: High-Octane Next.js & WebGPU",
    category: "Frontend & 3D Web",
    icon: "🧪",
    level: "Intermediate",
    mentor: "Staff Fullstack Architect",
    timing: "Day 1 · 03:30 PM",
    desc: "Brew 60fps web applications using Next.js Turbopack, WebSockets, and lightweight voxel rendering in WebGL/WebGPU.",
    topics: [
      "Next.js 16 Server Actions",
      "WebSockets Sync",
      "Three.js / Shaders",
    ],
  },
  {
    title: "The Anvil: Resilient Cloud & Zero-Trust Defense",
    category: "Cloud & Infrastructure",
    icon: "⚒️",
    level: "All Levels",
    mentor: "DevOps & Site Reliability Engineer",
    timing: "Day 1 · 05:00 PM",
    desc: "Forge resilient serverless pipelines, Docker containerization, and automated CI/CD deployment under heavy traffic.",
    topics: [
      "Docker & Container Triage",
      "Edge Deployment",
      "Telemetry & Healthchecks",
    ],
  },
];

export function Workshops() {
  return (
    <section
      id="workshops"
      className="relative flex-1 flex flex-col justify-center py-20 sm:py-24 bg-[#1c2638] border-t border-white/15 overflow-hidden"
    >
      <div className="absolute inset-0 mc-bedrock-pattern opacity-30 pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/60 border border-white/20 mb-4">
            <Wand2 className="size-3.5 text-[#c084fc]" />
            <span className="font-pixel text-[10px] text-[#c084fc] tracking-widest uppercase">
              SECTOR 05 · ENCHANTMENT STATIONS
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            WORKSHOPS & GUILDS
          </h2>
          <p className="mt-4 text-white/70 font-sans text-sm sm:text-base leading-relaxed">
            Sharpen your weapons before the sprint. Industry mentors guide
            hands-on technical sessions right on campus.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {WORKSHOPS.map((ws, i) => (
            <motion.div
              key={ws.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="mc-panel rounded-xl p-6 sm:p-7 flex flex-col justify-between border-2 border-black hover:border-[#ffdd59]/50 transition-all shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl p-2 rounded bg-black/50 border border-white/10">
                    {ws.icon}
                  </span>
                  <span className="font-pixel text-[10px] text-[#ffdd59] bg-[#ffdd59]/10 px-2 py-1 rounded border border-[#ffdd59]/30 uppercase">
                    {ws.timing}
                  </span>
                </div>

                <span className="font-pixel text-[10px] text-white/50 uppercase tracking-wider block mb-1">
                  {ws.category}
                </span>
                <h3 className="font-pixel text-sm sm:text-base text-white tracking-wide leading-snug mb-3">
                  {ws.title}
                </h3>

                <p className="text-white/75 font-sans text-xs sm:text-sm leading-relaxed mb-4">
                  {ws.desc}
                </p>

                <div className="mb-4">
                  <p className="font-pixel text-[10px] text-white/50 uppercase mb-2">
                    CURRICULUM MODULES:
                  </p>
                  <ul className="space-y-1.5">
                    {ws.topics.map((t) => (
                      <li
                        key={t}
                        className="flex items-center gap-2 text-xs text-white/80 font-sans"
                      >
                        <span className="text-[#c084fc] font-pixel text-[10px]">
                          ◆
                        </span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-white/60 font-sans truncate max-w-[200px]">
                  Guided by: {ws.mentor}
                </span>
                <span className="font-pixel text-[10px] text-[#55ff55]">
                  FREE ACCESS
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
