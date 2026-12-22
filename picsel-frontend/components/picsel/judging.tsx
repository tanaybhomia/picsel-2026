'use client'

import { motion } from 'framer-motion'
import { CheckSquare, Cpu, Eye, Lightbulb, Scale, Sparkles, Target } from 'lucide-react'
import React from 'react'

const CRITERIA = [
  {
    weight: '30%',
    title: 'Working Functional Prototype',
    icon: <Cpu className="size-6 text-[#77c73a]" />,
    color: '#77c73a',
    desc: 'Slides are not shipped. The prototype must execute live before the jury with real inputs and reactive outputs.',
    checks: ['Live demo without pre-rendered video tricks', 'Core user workflow operates end-to-end', 'Error handling and basic resilience'],
  },
  {
    weight: '25%',
    title: 'Redstone Architectural Polish',
    icon: <Target className="size-6 text-[#ff5722]" />,
    color: '#ff5722',
    desc: 'Clean codebases stand the test of time. Clean modular structure, meaningful commit history, and API documentation.',
    checks: ['Readable, organized codebase on GitHub', 'Sensible choice of database and tech stack', 'Security awareness and secret protection'],
  },
  {
    weight: '25%',
    title: 'Innovation & Boundary Breaking',
    icon: <Lightbulb className="size-6 text-[#ffdd59]" />,
    color: '#ffdd59',
    desc: 'Avoid generic clone apps. Teams are rewarded for questioning defaults, creative mechanics, and unconventional integrations.',
    checks: ['Original approach to the problem track', 'Creative feature combinations', 'Delightful user feedback and aesthetics'],
  },
  {
    weight: '20%',
    title: 'Real-World Impact & Delivery',
    icon: <Scale className="size-6 text-[#c084fc]" />,
    color: '#c084fc',
    desc: 'Solve real human problems. The solution should clearly articulate who it serves and how it scales beyond hackathon weekend.',
    checks: ['Clear problem definition and beneficiary', 'Practical feasibility and deployment readiness', 'Concise, compelling 3-minute pitch'],
  },
]

export function Judging() {
  return (
    <section id="judging" className="relative flex-1 flex flex-col justify-center py-20 sm:py-24 bg-[#172031] border-t border-white/15 overflow-hidden">
      <div className="absolute inset-0 mc-bedrock-pattern opacity-35 pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/60 border border-white/20 mb-4">
            <Scale className="size-3.5 text-[#55ff55]" />
            <span className="font-pixel text-[10px] text-[#55ff55] tracking-widest uppercase">
              SECTOR 06 · JURY PROTOCOL
            </span>
          </div>
          <h2 className="font-pixel text-2xl sm:text-4xl text-white mc-text-shadow tracking-wide leading-tight">
            JUDGING RUBRIC
          </h2>
          <p className="mt-4 text-white/70 font-sans text-sm sm:text-base leading-relaxed">
            Every submission is judged against four weighted pillars by faculty, alumni, and industry engineers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CRITERIA.map((crit, idx) => (
            <motion.div
              key={crit.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="mc-panel p-6 rounded-xl flex flex-col justify-between border-2 border-black hover:border-white/30 transition-all shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-lg bg-black/60 border border-white/10">{crit.icon}</div>
                  <span
                    className="font-pixel text-lg sm:text-xl font-bold mc-text-shadow"
                    style={{ color: crit.color }}
                  >
                    {crit.weight}
                  </span>
                </div>

                <h3 className="font-pixel text-sm sm:text-base text-white tracking-wide mb-3 leading-snug">
                  {crit.title}
                </h3>

                <p className="text-white/75 font-sans text-xs leading-relaxed mb-4">
                  {crit.desc}
                </p>

                <div className="pt-3 border-t border-white/10">
                  <p className="font-pixel text-[9px] text-white/50 uppercase mb-2">CHECKPOINTS:</p>
                  <ul className="space-y-1.5">
                    {crit.checks.map((c) => (
                      <li key={c} className="flex items-start gap-1.5 text-xs text-white/80 font-sans">
                        <span className="text-[#55ff55] font-pixel text-[9px] mt-0.5">✔</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
