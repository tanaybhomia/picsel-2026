'use client'

import { useCallback, useState } from 'react'
import { About } from '@/components/picsel/about'
import { WelcomePrelude } from '@/components/picsel/cutscene'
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
  const [selectedWorld, setSelectedWorld] = useState<'overworld' | 'nether' | 'the-end'>('overworld')
  const [selectedTrack, setSelectedTrack] = useState<string | undefined>(undefined)

  const scrollToPrelude = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const scrollToPortals = useCallback(() => {
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const handleExploreWorlds = useCallback(() => {
    document.getElementById('worlds')?.scrollIntoView({ behavior: 'smooth' })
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
        onReplayCutscene={scrollToPrelude}
      />

      <main id="main-content">
        <WelcomePrelude
          onEnterPortals={scrollToPortals}
          onExploreWorlds={handleExploreWorlds}
        />
        <HeroPortals
          onOpenProblemStatement={handleOpenProblemStatement}
          onOpenRegister={() => setRegisterOpen(true)}
          onReplayCutscene={scrollToPrelude}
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
    </div>
  )
}
