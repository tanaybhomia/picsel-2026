'use client'

import { AnimatePresence } from 'framer-motion'
import { useCallback, useState } from 'react'
import { About } from '@/components/picsel/about'
import { Cutscene } from '@/components/picsel/cutscene'
import {
  AdventureCallout,
  EventCountdown,
  EventGallery,
  MeetTheTeam,
  WallOfLove,
} from '@/components/picsel/event-sections'
import { Faq } from '@/components/picsel/faq'
import { Footer } from '@/components/picsel/footer'
import { HeroPortals } from '@/components/picsel/hero-portals'
import { Judging } from '@/components/picsel/judging'
import { MapModal } from '@/components/picsel/map-modal'
import { Nav } from '@/components/picsel/nav'
import { ProblemStatements } from '@/components/picsel/problem-statements'
import { Prizes } from '@/components/picsel/prizes'
import { RegistrationDialog } from '@/components/picsel/registration-dialog'
import { Sponsors } from '@/components/picsel/sponsors'
import { Timeline } from '@/components/picsel/timeline'
import { Workshops } from '@/components/picsel/workshops'

export default function Page() {
  const [mapOpen, setMapOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)
  const [cutsceneOpen, setCutsceneOpen] = useState(true)
  const [cutsceneKey, setCutsceneKey] = useState(0)
  const [selectedWorld, setSelectedWorld] = useState<'overworld' | 'nether' | 'the-end'>('overworld')
  const [selectedTrack, setSelectedTrack] = useState<string | undefined>(undefined)

  const closeCutscene = useCallback(() => setCutsceneOpen(false), [])
  const replayCutscene = useCallback(() => {
    setCutsceneKey((key) => key + 1)
    setCutsceneOpen(true)
  }, [])

  const handleExploreWorlds = useCallback(() => {
    window.setTimeout(() => {
      document.getElementById('worlds')?.scrollIntoView({ behavior: 'smooth' })
    }, 650)
  }, [])

  const handleOpenProblemStatement = (worldId: 'overworld' | 'nether' | 'the-end') => {
    setSelectedWorld(worldId)
    const el = document.getElementById('worlds')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSelectTrack = (trackTitle: string) => {
    setSelectedTrack(trackTitle)
    setRegisterOpen(true)
  }

  return (
    <div className="relative min-h-screen bg-[#0b0d13] text-[#f3f5fa] selection:bg-[#77c73a]/30 selection:text-white">
      {/* Skip to Content for Accessibility */}
      <a
        href="#main-content"
        className="sr-only z-[120] rounded bg-[#ffdd59] px-4 py-2 font-pixel text-xs text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4 border-2 border-black"
      >
        Skip to main quest
      </a>

      {/* Primary Fixed Navigation Bar */}
      <Nav
        onOpenMap={() => setMapOpen(true)}
        onOpenRegister={() => setRegisterOpen(true)}
        onReplayCutscene={replayCutscene}
      />

      <main id="main-content">
        <HeroPortals
          onOpenProblemStatement={handleOpenProblemStatement}
          onOpenRegister={() => setRegisterOpen(true)}
          onReplayCutscene={replayCutscene}
          onSelectTrack={handleSelectTrack}
        />
        <EventCountdown />
        <About />
        <ProblemStatements
          initialWorld={selectedWorld}
          onSelectTrack={handleSelectTrack}
          onWorldChange={setSelectedWorld}
        />
        <Sponsors />
        <Prizes />
        <Timeline />
        <Workshops />
        <Judging />
        <AdventureCallout onOpenRegister={() => setRegisterOpen(true)} />
        <Faq />
        <MeetTheTeam />
        <EventGallery />
        <WallOfLove />
      </main>

      <Footer />

      <MapModal
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        onTeleportToWorld={handleOpenProblemStatement}
      />

      <RegistrationDialog
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
        selectedTrack={selectedTrack}
      />

      <AnimatePresence mode="wait">
        {cutsceneOpen && (
          <Cutscene
            key={cutsceneKey}
            onComplete={closeCutscene}
            onExploreWorlds={handleExploreWorlds}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
