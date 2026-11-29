'use client'

import { motion } from 'framer-motion'
import { Flame, Sparkles, Trophy, Volume2, Wand2, Zap } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { sound } from '@/lib/sound'

interface BossWidgetProps {
  currentPhase?: string
}

export function BossWidget({ currentPhase }: BossWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedBoss, setSelectedBoss] = useState<'dragon' | 'warden' | 'wither'>('dragon')
  const [roaring, setRoaring] = useState(false)
  const [dragonHealth, setDragonHealth] = useState(100)
  const [expAwarded, setExpAwarded] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Three.js Scene Setup
    const scene = new THREE.Scene()
    const width = container.clientWidth
    const height = container.clientHeight

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 1.5, 6)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    // Ambient & Directional Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9)
    scene.add(ambientLight)

    const purpleLight = new THREE.PointLight(0xa855f7, 3, 20)
    purpleLight.position.set(2, 4, 3)
    scene.add(purpleLight)

    const rimLight = new THREE.DirectionalLight(0xd670ff, 1.5)
    rimLight.position.set(-5, 5, -2)
    scene.add(rimLight)

    // Build 3D Voxel Mob Groups
    const mobGroup = new THREE.Group()
    scene.add(mobGroup)

    // 1. Dragon Body & Parts
    const dragonMat = new THREE.MeshStandardMaterial({
      color: 0x18181c,
      roughness: 0.7,
      metalness: 0.2,
    })
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xd670ff })
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0x221c2e,
      roughness: 0.6,
      side: THREE.DoubleSide,
    })

    // Torso
    const torsoGeo = new THREE.BoxGeometry(1.2, 0.8, 2.2)
    const torso = new THREE.Mesh(torsoGeo, dragonMat)
    mobGroup.add(torso)

    // Neck & Head
    const neckGeo = new THREE.BoxGeometry(0.5, 0.5, 0.8)
    const neck = new THREE.Mesh(neckGeo, dragonMat)
    neck.position.set(0, 0.4, 1.3)
    neck.rotation.x = -Math.PI / 8
    mobGroup.add(neck)

    const headGeo = new THREE.BoxGeometry(0.7, 0.6, 0.9)
    const head = new THREE.Mesh(headGeo, dragonMat)
    head.position.set(0, 0.7, 1.8)
    mobGroup.add(head)

    // Glowing Purple Eyes
    const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.12), eyeMat)
    leftEye.position.set(-0.36, 0.8, 2.1)
    const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.12), eyeMat)
    rightEye.position.set(0.36, 0.8, 2.1)
    mobGroup.add(leftEye, rightEye)

    // Snout
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.6), dragonMat)
    snout.position.set(0, 0.55, 2.3)
    mobGroup.add(snout)

    // Wings (Flapping hierarchy)
    const leftWingGroup = new THREE.Group()
    leftWingGroup.position.set(-0.6, 0.3, 0.2)
    const leftWingMesh = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 1.2), wingMat)
    leftWingMesh.position.set(-1.2, 0, 0)
    leftWingGroup.add(leftWingMesh)
    mobGroup.add(leftWingGroup)

    const rightWingGroup = new THREE.Group()
    rightWingGroup.position.set(0.6, 0.3, 0.2)
    const rightWingMesh = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 1.2), wingMat)
    rightWingMesh.position.set(1.2, 0, 0)
    rightWingGroup.add(rightWingMesh)
    mobGroup.add(rightWingGroup)

    // Tail
    const tailGeo = new THREE.BoxGeometry(0.4, 0.35, 1.8)
    const tail = new THREE.Mesh(tailGeo, dragonMat)
    tail.position.set(0, 0, -1.8)
    mobGroup.add(tail)

    // Breath Particles System
    const particleCount = 60
    const particleGeo = new THREE.BufferGeometry()
    const particlePositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount * 3; i++) {
      particlePositions[i] = (Math.random() - 0.5) * 0.5
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0xc084fc,
      size: 0.12,
      transparent: true,
      opacity: 0.8,
    })
    const breathParticles = new THREE.Points(particleGeo, particleMat)
    breathParticles.position.set(0, 0.5, 2.6)
    mobGroup.add(breathParticles)

    // Mouse Tracking
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
    }
    window.addEventListener('mousemove', handleMouseMove)

    // Resize
    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    // Animation Loop
    let clock = new THREE.Clock()
    let frameId: number

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const elapsedTime = clock.getElapsedTime()

      // Smooth mouse follow
      targetX += (mouseX - targetX) * 0.05
      targetY += (mouseY - targetY) * 0.05

      // Wing flapping
      const flap = Math.sin(elapsedTime * 4.5) * 0.4
      leftWingGroup.rotation.z = flap
      rightWingGroup.rotation.z = -flap

      // Body hovering float
      mobGroup.position.y = Math.sin(elapsedTime * 2) * 0.15
      mobGroup.rotation.y = Math.PI + targetX * 0.6
      mobGroup.rotation.x = targetY * 0.35 + Math.sin(elapsedTime * 1.5) * 0.05

      // Particle breath animation
      const pos = particleGeo.attributes.position.array as Float32Array
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 2] += 0.04
        pos[i * 3 + 1] += (Math.random() - 0.48) * 0.02
        pos[i * 3] += (Math.random() - 0.5) * 0.02
        if (pos[i * 3 + 2] > 2.5) {
          pos[i * 3 + 2] = 0
          pos[i * 3 + 1] = 0
          pos[i * 3] = 0
        }
      }
      particleGeo.attributes.position.needsUpdate = true

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(frameId)
      renderer.dispose()
    }
  }, [selectedBoss])

  const attackBoss = () => {
    sound.playLevelUp()
    setRoaring(true)
    setDragonHealth((prev) => Math.max(0, prev - 25))
    setExpAwarded(true)
    setTimeout(() => setRoaring(false), 2500)
  }

  return (
    <div className="mc-panel rounded-2xl p-6 sm:p-7 border-2 border-[#9c38cf]/60 bg-[#120a1d]/90 shadow-[0_0_35px_rgba(156,56,207,0.4)] relative overflow-hidden">
      {/* Header Info */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
        <div className="flex items-center gap-2.5">
          <Trophy className="size-5 text-[#ffd700]" />
          <div>
            <span className="font-pixel text-[9px] text-[#c084fc] block tracking-wider uppercase">
              SECTOR 03 · FINAL BOSS ENCOUNTER
            </span>
            <h3 className="font-pixel text-sm sm:text-base text-white tracking-wide">
              THE ENDER DRAGON
            </h3>
          </div>
        </div>

        {/* Boss Switcher */}
        <div className="flex items-center gap-1 bg-black/60 p-1 rounded border border-white/10">
          <button
            type="button"
            onClick={() => setSelectedBoss('dragon')}
            className={`px-2 py-0.5 rounded font-pixel text-[9px] ${
              selectedBoss === 'dragon' ? 'bg-[#9c38cf] text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            DRAGON
          </button>
          <button
            type="button"
            onClick={() => setSelectedBoss('warden')}
            className={`px-2 py-0.5 rounded font-pixel text-[9px] ${
              selectedBoss === 'warden' ? 'bg-[#00cec9] text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            WARDEN
          </button>
          <button
            type="button"
            onClick={() => setSelectedBoss('wither')}
            className={`px-2 py-0.5 rounded font-pixel text-[9px] ${
              selectedBoss === 'wither' ? 'bg-[#ff5722] text-white font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            WITHER
          </button>
        </div>
      </div>

      {/* Boss Health Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-[10px] font-pixel text-white/70 mb-1">
          <span>BOSS HEALTH</span>
          <span className="text-[#d670ff]">{dragonHealth}/100 HP</span>
        </div>
        <div className="w-full h-3 rounded bg-black/70 border border-white/20 p-0.5">
          <div
            className="h-full bg-gradient-to-r from-[#9c38cf] via-[#c084fc] to-[#e9d5ff] rounded-sm transition-all duration-500 shadow-[0_0_10px_#c084fc]"
            style={{ width: `${dragonHealth}%` }}
          />
        </div>
      </div>

      {/* 3D WebGL Canvas Viewport */}
      <div
        ref={containerRef}
        onClick={attackBoss}
        title="Click to strike the Ender Dragon!"
        className="w-full h-64 sm:h-72 rounded-xl bg-black/60 border border-[#9c38cf]/40 shadow-inner cursor-pointer relative group flex items-center justify-center overflow-hidden"
      >
        {/* Hover Hint */}
        <div className="absolute top-3 left-3 bg-black/80 px-2.5 py-1 rounded text-[9px] font-pixel text-[#d670ff] border border-[#d670ff]/30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          ⚔️ CLICK TO STRIKE BOSS
        </div>

        {roaring && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.1, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute z-20 bg-black/90 text-[#d670ff] font-pixel text-xs px-4 py-2 rounded-lg border-2 border-[#d670ff] shadow-[0_0_20px_#d670ff] animate-bounce"
          >
            🐲 ROAAAR! +500 BOSS SLAYER EXP!
          </motion.div>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/60">
        <span>Mouse tracks 3D model in real time</span>
        {expAwarded && <span className="font-pixel text-[10px] text-[#55ff55]">✔ EXP CLAIMED</span>}
      </div>
    </div>
  )
}
