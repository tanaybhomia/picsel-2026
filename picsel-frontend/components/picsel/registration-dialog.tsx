'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { REGISTRATION_URL } from '@/lib/site'
import { sound } from '@/lib/sound'

interface RegistrationDialogProps {
  open: boolean
  onClose: () => void
  selectedTrack?: string
}

export function RegistrationDialog({ open, onClose, selectedTrack }: RegistrationDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        sound.playClick()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-dialog-title"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            className="mc-panel relative w-full max-w-lg overflow-y-auto rounded-xl border-2 border-black p-6 shadow-[0_20px_60px_rgba(0,0,0,0.9)] sm:p-8"
          >
            <button
              type="button"
              onClick={() => {
                sound.playClick()
                onClose()
              }}
              aria-label="Close registration details"
              className="absolute right-4 top-4 rounded border border-white/20 bg-black/60 p-2 text-white/70 transition-colors hover:text-white"
            >
              <X aria-hidden="true" className="size-4" />
            </button>

            <div className="mb-5 flex items-center gap-2 text-[#ffdd59]">
              <CalendarDays aria-hidden="true" className="size-4" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em]">PICSEL 2026 · Registration</span>
            </div>
            <h2 id="registration-dialog-title" className="font-pixel text-lg leading-relaxed text-white sm:text-xl">
              Your next adventure starts here.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/75">
              PICSEL is planned for the first week of November 2026 at VESIT, Mumbai. The exact event date and
              registration details will be announced soon.
            </p>

            {selectedTrack && (
              <div className="mt-5 rounded border border-[#77c73a]/40 bg-[#77c73a]/10 p-3">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#b4ee85]">
                  Your selected challenge
                </span>
                <span className="mt-1 block text-sm font-semibold text-white">{selectedTrack}</span>
              </div>
            )}

            {REGISTRATION_URL ? (
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noreferrer"
                className="mc-btn-wood mt-6 inline-flex w-full items-center justify-center gap-2 rounded px-5 py-3 font-pixel text-xs uppercase tracking-wider"
              >
                Continue to registration
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            ) : (
              <div className="mt-6 rounded-lg border border-[#ffdd59]/30 bg-[#ffdd59]/[0.07] p-4">
                <p className="font-pixel text-[10px] leading-relaxed text-[#ffdd59]">REGISTRATION OPENS SOON</p>
                <p className="mt-2 text-xs leading-5 text-white/70">
                  The official sign-up link is not available yet. No personal details have been collected or sent.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="mc-btn-stone mt-4 w-full rounded px-5 py-2.5 font-pixel text-[10px] uppercase tracking-wider"
            >
              Back to the adventure
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
