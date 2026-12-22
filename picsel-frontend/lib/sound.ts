// Audio synthesizer for authentic Minecraft sound effects using Web Audio API
// No external MP3 downloads required - 100% reliable, zero latency!

class SoundEngine {
  private ctx: AudioContext | null = null
  private muted: boolean = false

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('picsel-muted')
      this.muted = saved === 'true'
    }
  }

  private initCtx() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  public isMuted() {
    return this.muted
  }

  public toggleMute() {
    this.muted = !this.muted
    if (typeof window !== 'undefined') {
      localStorage.setItem('picsel-muted', String(this.muted))
    }
    if (!this.muted) {
      this.playClick()
    }
    return this.muted
  }

  // Authentic Minecraft UI wooden button click
  public playClick() {
    if (this.muted) return
    const ctx = this.initCtx()
    if (!ctx) return

    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(320, now)
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.04)

      gain.gain.setValueAtTime(0.35, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.04)
    } catch {}
  }

  // Minecraft Nether/End Portal warp swoosh sound
  public playPortalWarp() {
    if (this.muted) return
    const ctx = this.initCtx()
    if (!ctx) return

    try {
      const now = ctx.currentTime
      const duration = 0.65

      // Low rumble osc
      const osc1 = ctx.createOscillator()
      const gain1 = ctx.createGain()
      osc1.type = 'sawtooth'
      osc1.frequency.setValueAtTime(110, now)
      osc1.frequency.exponentialRampToValueAtTime(55, now + duration)

      // Filter for deep portal resonance
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(400, now)
      filter.frequency.exponentialRampToValueAtTime(120, now + duration)

      gain1.gain.setValueAtTime(0.25, now)
      gain1.gain.exponentialRampToValueAtTime(0.001, now + duration)

      osc1.connect(filter)
      filter.connect(gain1)
      gain1.connect(ctx.destination)

      // High shimmering ether tone
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.type = 'sine'
      osc2.frequency.setValueAtTime(440, now)
      osc2.frequency.linearRampToValueAtTime(660, now + duration * 0.5)
      osc2.frequency.exponentialRampToValueAtTime(220, now + duration)

      gain2.gain.setValueAtTime(0.12, now)
      gain2.gain.exponentialRampToValueAtTime(0.001, now + duration)

      osc2.connect(gain2)
      gain2.connect(ctx.destination)

      osc1.start(now)
      osc2.start(now)
      osc1.stop(now + duration)
      osc2.stop(now + duration)
    } catch {}
  }

  // Minecraft XP orb pick-up chime
  public playXpOrb() {
    if (this.muted) return
    const ctx = this.initCtx()
    if (!ctx) return

    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      // High pitched double chime tone
      osc.frequency.setValueAtTime(880, now)
      osc.frequency.setValueAtTime(1174, now + 0.05)

      gain.gain.setValueAtTime(0.2, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.14)
    } catch {}
  }

  // Minecraft Level Up fanfare (ascending chord)
  public playLevelUp() {
    if (this.muted) return
    const ctx = this.initCtx()
    if (!ctx) return

    try {
      const notes = [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6
      const noteDuration = 0.09
      const startTime = ctx.currentTime

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const time = startTime + idx * noteDuration

        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, time)

        gain.gain.setValueAtTime(0.25, time)
        gain.gain.exponentialRampToValueAtTime(0.001, time + noteDuration * 1.5)

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start(time)
        osc.stop(time + noteDuration * 1.5)
      })
    } catch {}
  }

  // Creeper hiss Easter Egg: Tssshhh...
  public playCreeperHiss() {
    if (this.muted) return
    const ctx = this.initCtx()
    if (!ctx) return

    try {
      const bufferSize = ctx.sampleRate * 0.5
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1
      }

      const noise = ctx.createBufferSource()
      noise.buffer = buffer

      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.value = 3500
      filter.Q.value = 3

      const gain = ctx.createGain()
      const now = ctx.currentTime
      gain.gain.setValueAtTime(0.01, now)
      gain.gain.linearRampToValueAtTime(0.25, now + 0.1)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5)

      noise.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)

      noise.start(now)
      noise.stop(now + 0.5)
    } catch {}
  }
}

export const sound = new SoundEngine()
