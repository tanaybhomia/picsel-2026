'use client'

import React, { useEffect, useRef } from 'react'

interface ParticlesProps {
  dimension: 'hub' | 'overworld' | 'nether' | 'the-end'
  className?: string
}

export function DimensionParticles({ dimension, className = '' }: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let width = (canvas.width = canvas.offsetWidth)
    let height = (canvas.height = canvas.offsetHeight)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', handleResize)

    // Particle definition based on dimension
    interface Particle {
      x: number
      y: number
      size: number
      speedY: number
      speedX: number
      opacity: number
      color: string
      pulseSpeed: number
    }

    const particleCount = dimension === 'nether' ? 45 : dimension === 'the-end' ? 35 : 25
    const particles: Particle[] = []

    const getParticleConfig = () => {
      if (dimension === 'nether') {
        // Fiery ash and rising embers
        return {
          colors: ['#ff4757', '#ff7f50', '#ffa502', '#ff6b81'],
          speedY: -(0.8 + Math.random() * 1.6),
          speedX: (Math.random() - 0.5) * 0.8,
          size: 1.5 + Math.random() * 3,
        }
      } else if (dimension === 'the-end') {
        // Purple void particles drifting
        return {
          colors: ['#a855f7', '#c084fc', '#e9d5ff', '#d8b4fe'],
          speedY: (Math.random() - 0.5) * 0.7,
          speedX: (Math.random() - 0.5) * 0.7,
          size: 1.2 + Math.random() * 2.5,
        }
      } else if (dimension === 'overworld') {
        // Floating green spores / sun rays
        return {
          colors: ['#74bf34', '#a6e22e', '#f1f2f6', '#ffd32a'],
          speedY: (Math.random() - 0.3) * 0.6,
          speedX: 0.3 + Math.random() * 0.6,
          size: 1.5 + Math.random() * 2.5,
        }
      } else {
        // Hub: Golden and mystic portal dust
        return {
          colors: ['#ffd700', '#55ffff', '#ff5555', '#d670ff', '#ffffff'],
          speedY: -(0.4 + Math.random() * 0.8),
          speedX: (Math.random() - 0.5) * 0.5,
          size: 1.2 + Math.random() * 2.2,
        }
      }
    }

    for (let i = 0; i < particleCount; i++) {
      const cfg = getParticleConfig()
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: cfg.size,
        speedY: cfg.speedY,
        speedX: cfg.speedX,
        opacity: 0.2 + Math.random() * 0.7,
        color: cfg.colors[Math.floor(Math.random() * cfg.colors.length)],
        pulseSpeed: 0.01 + Math.random() * 0.02,
      })
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.y += p.speedY
        p.x += p.speedX

        // Subtle breathing glow opacity
        p.opacity += Math.sin(Date.now() * p.pulseSpeed) * 0.015
        if (p.opacity > 0.85) p.opacity = 0.85
        if (p.opacity < 0.15) p.opacity = 0.15

        // Wrap around boundaries
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0

        ctx.save()
        ctx.globalAlpha = p.opacity
        ctx.fillStyle = p.color
        ctx.shadowBlur = 8
        ctx.shadowColor = p.color

        // Draw pixelated square particles (authentic Minecraft style!)
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), Math.ceil(p.size), Math.ceil(p.size))
        ctx.restore()
      }

      animationId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
    }
  }, [dimension])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 size-full z-10 ${className}`}
    />
  )
}
