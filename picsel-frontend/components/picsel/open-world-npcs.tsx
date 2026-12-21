'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { sound } from '@/lib/sound'

type CharacterKind = 'creeper' | 'iron-golem' | 'piglin' | 'enderman'

const DIALOGUE: Record<CharacterKind, string[]> = {
  creeper: [
    'Psst... click if you dare. I have explosive feedback.',
    'Build something brilliant... or else. Tssssss.',
    'You clicked twice? Braver than the average coder.',
    'Okay, okay. That idea is lit. 💥',
  ],
  'iron-golem': [
    'Welcome, builder. The Overworld is yours to shape.',
    'Strong ideas protect the people who need them most.',
    'Find a real-world problem and build a solution that lasts.',
    'The village believes in your team. Now go make an impact.',
  ],
  piglin: [
    'A bold idea? Now that is worth more than gold.',
    'Prove your build is powerful enough to survive the Nether.',
    'Bring me a working prototype and we have a deal.',
    'The portal is open. Show me what your team can forge.',
  ],
  enderman: [
    'You looked right at me... bold move, builder.',
    'I have seen the future. It needs better software.',
    'Build beyond the horizon. Try not to blink.',
    'The void has challenges. You have the code to face them.',
  ],
}

const CHARACTER_DETAILS: Record<CharacterKind, { name: string; accent: string }> = {
  creeper: { name: 'CREEPER', accent: '#7dff65' },
  'iron-golem': { name: 'IRON GOLEM', accent: '#d8ddd5' },
  piglin: { name: 'PIGLIN', accent: '#ff9a55' },
  enderman: { name: 'ENDERMAN', accent: '#d58aff' },
}

function Character({
  kind,
  className,
  bubblePosition = 'top',
  sourceBounds,
  mobileObjectPositionX = 0.5,
  idlePrompt,
}: {
  kind: CharacterKind
  className?: string
  bubblePosition?: 'top' | 'top-left' | 'below' | 'left'
  sourceBounds?: { x: number; y: number; width: number; height: number }
  mobileObjectPositionX?: number
  idlePrompt?: string
}) {
  const [dialogueIndex, setDialogueIndex] = useState(0)
  const [isTalking, setIsTalking] = useState(false)
  const [targetStyle, setTargetStyle] = useState<CSSProperties>()
  const rootRef = useRef<HTMLDivElement>(null)
  const details = CHARACTER_DETAILS[kind]
  const lines = DIALOGUE[kind]
  const sourceX = sourceBounds?.x
  const sourceY = sourceBounds?.y
  const sourceWidth = sourceBounds?.width
  const sourceHeight = sourceBounds?.height

  useEffect(() => {
    const root = rootRef.current
    if (
      !root ||
      sourceX === undefined ||
      sourceY === undefined ||
      sourceWidth === undefined ||
      sourceHeight === undefined
    ) return

    const updateTargetPosition = () => {
      const { width, height } = root.getBoundingClientRect()
      if (!width || !height) return

      const imageWidth = 1360
      const imageHeight = 768
      const scale = Math.max(width / imageWidth, height / imageHeight)
      const renderedWidth = imageWidth * scale
      const renderedHeight = imageHeight * scale
      const isNarrowViewport = window.matchMedia('(max-aspect-ratio: 4/3)').matches
      const positionX = isNarrowViewport ? mobileObjectPositionX : 0.5
      const offsetX = (renderedWidth - width) * positionX
      const offsetY = (renderedHeight - height) * 0.5

      setTargetStyle({
        left: sourceX * renderedWidth - offsetX,
        top: sourceY * renderedHeight - offsetY,
        width: sourceWidth * renderedWidth,
        height: sourceHeight * renderedHeight,
      })
    }

    const observer = new ResizeObserver(updateTargetPosition)
    observer.observe(root)
    window.addEventListener('resize', updateTargetPosition)
    updateTargetPosition()

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateTargetPosition)
    }
  }, [mobileObjectPositionX, sourceHeight, sourceWidth, sourceX, sourceY])

  const handleClick = () => {
    if (kind === 'creeper') sound.playCreeperHiss()
    else if (kind === 'enderman') sound.playPortalWarp()
    else sound.playClick()
    if (isTalking) {
      setDialogueIndex((index) => (index + 1) % lines.length)
    } else {
      setIsTalking(true)
    }
  }

  return (
    <div
      ref={rootRef}
      className={`pointer-events-none absolute z-30 ${className ?? 'inset-0'}`}
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Talk to ${details.name.toLowerCase()}`}
        aria-expanded={isTalking}
        title={`Talk to ${details.name.toLowerCase()}`}
        style={sourceBounds ? targetStyle : undefined}
        className={`group pointer-events-auto ${
          sourceBounds
            ? 'absolute'
            : 'relative block size-full'
        } cursor-pointer touch-manipulation rounded-sm focus-visible:outline-none`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-3 rounded-full opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-80 group-focus-visible:opacity-80 ${
            isTalking ? 'opacity-70' : ''
          }`}
          style={{
            background: `radial-gradient(ellipse, ${details.accent}88 0%, ${details.accent}35 45%, transparent 75%)`,
          }}
        />
        <AnimatePresence mode="wait">
          {!isTalking && idlePrompt && (
            <motion.span
              key="idle-prompt"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute bottom-full left-0 z-30 mb-1.5 hidden whitespace-nowrap rounded border border-white/25 bg-black/90 px-2.5 py-1 font-sans text-[11px] font-medium text-white shadow-lg sm:block"
            >
              {idlePrompt}
            </motion.span>
          )}
          {isTalking && (
            <motion.div
              key={dialogueIndex}
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -5, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              className={`pointer-events-none absolute z-40 w-52 sm:w-64 ${
                bubblePosition === 'top'
                  ? 'bottom-full right-0 mb-2'
                  : bubblePosition === 'top-left'
                    ? 'bottom-full left-0 mb-2'
                    : bubblePosition === 'below'
                      ? 'left-1/2 top-full mt-2 -translate-x-1/2'
                      : 'right-full top-1/2 mr-2 -translate-y-1/2'
              }`}
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              <div
                className="w-full rounded-xl border bg-black/90 p-3 text-left shadow-[0_8px_30px_rgba(0,0,0,0.55)] backdrop-blur-md"
                style={{
                  borderColor: `${details.accent}88`,
                  boxShadow: `0 8px 30px rgba(0,0,0,0.55), 0 0 18px ${details.accent}20`,
                }}
              >
                <span
                  className="mb-1.5 flex items-center justify-between font-mono text-[9px] font-bold uppercase tracking-[0.16em]"
                  style={{ color: details.accent }}
                >
                  <span>{details.name}</span>
                  <span className="animate-pulse text-white/40">CLICK TO REPLY ↻</span>
                </span>
                <span className="block text-xs leading-5 text-white/90">{lines[dialogueIndex]}</span>
              </div>
              {bubblePosition === 'top' && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-5 size-3 rotate-45 border-b border-r bg-black/90"
                  style={{ borderColor: `${details.accent}88` }}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  )
}

interface OpenWorldNpcsProps {
  dimension: 'hub' | 'overworld' | 'nether' | 'the-end'
}

export function OpenWorldNpcs({ dimension }: OpenWorldNpcsProps) {
  if (dimension === 'hub') {
    return (
      <Character
        kind="creeper"
        bubblePosition="top-left"
        idlePrompt="Ready to explore? 👀"
        className="bottom-[7%] left-[8%] h-[11%] min-h-12 w-[clamp(40px,5vw,64px)]"
      />
    )
  }

  if (dimension === 'overworld') {
    return (
      <Character
        kind="iron-golem"
        bubblePosition="top"
        sourceBounds={{ x: 0.86, y: 0.43, width: 0.065, height: 0.22 }}
        mobileObjectPositionX={1}
      />
    )
  }

  if (dimension === 'nether') {
    return (
      <Character
        kind="piglin"
        bubblePosition="top"
        sourceBounds={{ x: 0.64, y: 0.58, width: 0.09, height: 0.27 }}
        mobileObjectPositionX={0.72}
      />
    )
  }

  if (dimension === 'the-end') {
    return (
      <Character
        kind="enderman"
        bubblePosition="top-left"
        sourceBounds={{ x: 0.005, y: 0.51, width: 0.045, height: 0.2 }}
        mobileObjectPositionX={0}
      />
    )
  }

  return null
}
