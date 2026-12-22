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
import { SectionSnapController } from '@/components/picsel/section-snap'
import { Sponsors } from '@/components/picsel/sponsors'
import { StickyPage } from '@/components/picsel/sticky-page'
import { Timeline } from '@/components/picsel/timeline'
import { Workshops } from '@/components/picsel/workshops'

function scrollToSectionRoot(id: string, flushTop = false) {
  const el = document.getElementById(id)
  const target = (el?.closest('[data-sticky-root]') as HTMLElement | null) ?? el
  if (!target) return
  if (flushTop) {
    const top = target.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top, behavior: 'smooth' })
  } else {
    target.scrollIntoView({ behavior: 'smooth' })
  }
}

export default function Page() {
  const [mapOpen, setMapOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)
  const [selectedWorld, setSelectedWorld] = useState<'overworld' | 'nether' | 'the-end'>('overworld')
  const [selectedTrack, setSelectedTrack] = useState<string | undefined>(undefined)

  const scrollToPrelude = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const scrollToPortals = useCallback(() => {
    scrollToSectionRoot('home', true)
  }, [])

  const handleExploreWorlds = useCallback(() => {
    scrollToSectionRoot('worlds')
  }, [])

  const handleOpenProblemStatement = (worldId: 'overworld' | 'nether' | 'the-end') => {
    setSelectedWorld(worldId)
    scrollToSectionRoot('worlds')
  }

  const handleSelectTrack = (trackTitle: string) => {
    setSelectedTrack(trackTitle)
    setRegisterOpen(true)
  }

  return (
    <div className="relative min-h-screen bg-[#172030] text-[#f8fafc] selection:bg-[#77c73a]/30 selection:text-white">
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

      <SectionSnapController />

      <main id="main-content">
        <StickyPage zIndex={1} passThrough>
          <WelcomePrelude
            onEnterPortals={scrollToPortals}
            onExploreWorlds={handleExploreWorlds}
          />
        </StickyPage>

        <StickyPage zIndex={2} passThrough>
          <HeroPortals
            onOpenProblemStatement={handleOpenProblemStatement}
            onOpenRegister={() => setRegisterOpen(true)}
            onReplayCutscene={scrollToPrelude}
            onSelectTrack={handleSelectTrack}
          />
        </StickyPage>

        <StickyPage zIndex={3}>
          <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-[#192334]">
            <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-35" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(119,199,58,0.12),transparent_60%),radial-gradient(ellipse_at_85%_80%,rgba(77,237,244,0.08),transparent_50%)]"
            />
            <EventCountdown />
            <About />
          </div>
        </StickyPage>

        <StickyPage zIndex={4}>
          <ProblemStatements
            initialWorld={selectedWorld}
            onSelectTrack={handleSelectTrack}
            onWorldChange={setSelectedWorld}
          />
        </StickyPage>

        <StickyPage zIndex={5}>
          <Sponsors />
        </StickyPage>

        <StickyPage zIndex={6}>
          <Prizes />
        </StickyPage>

        <StickyPage zIndex={7}>
          <Timeline />
        </StickyPage>

        <StickyPage zIndex={8}>
          <Workshops />
        </StickyPage>

        <StickyPage zIndex={9}>
          <Judging />
        </StickyPage>

        <StickyPage zIndex={10}>
          <AdventureCallout onOpenRegister={() => setRegisterOpen(true)} />
        </StickyPage>

        <StickyPage zIndex={11}>
          <Faq />
        </StickyPage>

        <StickyPage zIndex={12}>
          <MeetTheTeam />
        </StickyPage>

        <StickyPage zIndex={13}>
          <EventGallery />
        </StickyPage>

        <StickyPage zIndex={14}>
          <WallOfLove />
          <Footer />
        </StickyPage>
      </main>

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
