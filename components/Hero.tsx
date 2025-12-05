'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Hero3D } from './Hero3D'
import { resumeData } from '@/data/resume'

const titles = ['Full-Stack Engineer', 'AI Engineer', 'MLOps Specialist']

export function Hero() {
  const [mounted, setMounted] = useState(false)
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100])

  useEffect(() => {
    if (typeof window === 'undefined') return
    setMounted(true)
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [reducedMotion])

  return (
    <motion.section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-24"
      style={{ opacity, y }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#1a1a1a]" />
      
      {/* Animated grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0, 217, 255, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: 3D Scene */}
          <div className="h-[400px] lg:h-[600px] relative">
            {mounted && !reducedMotion ? (
              <Canvas
                className="w-full h-full"
                gl={{ antialias: true, alpha: true }}
                dpr={[1, 2]}
              >
                <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00D9FF" />
                <Hero3D />
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  autoRotate
                  autoRotateSpeed={0.5}
                />
              </Canvas>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-64 h-64 relative">
                  <div className="absolute inset-0 rounded-full border-2 border-[#00D9FF] animate-pulse" />
                  <div className="absolute inset-8 rounded-full border-2 border-[#8B5CF6] animate-pulse" style={{ animationDelay: '0.5s' }} />
                </div>
              </div>
            )}
          </div>

          {/* Right: Content */}
          <div className="space-y-8 relative z-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold mb-4 text-white text-3d">
                {resumeData.personal.name}
              </h1>
              
              <div className="h-16 lg:h-20 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={currentTitleIndex}
                    initial={{ opacity: 0, y: 20, rotateX: -90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -20, rotateX: 90 }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl lg:text-5xl gradient-text font-semibold"
                  >
                    {titles[currentTitleIndex]}
                  </motion.h2>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-lg lg:text-xl text-white/90 max-w-xl"
            >
              {resumeData.personal.summary}
            </motion.p>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-3"
            >
              {resumeData.experience.slice(0, 1).map((exp, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#00D9FF] mt-2 animate-pulse" />
                  <p className="text-sm lg:text-base text-white">
                    {exp.role} @ {exp.company}
                  </p>
                </div>
              ))}
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#8B5CF6] mt-2 animate-pulse" style={{ animationDelay: '0.2s' }} />
                <p className="text-sm lg:text-base text-white">
                  Top Languages: {resumeData.skills[0].items.slice(0, 3).join(', ')}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00D9FF] mt-2 animate-pulse" style={{ animationDelay: '0.4s' }} />
                <p className="text-sm lg:text-base text-white">
                  Improved retrieval accuracy by 90% • Boosted efficiency by 150%
                </p>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('/resume.pdf', '_blank')}
                className="px-6 py-3 bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] text-black font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all"
              >
                View Resume
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('https://calendly.com/shreyas-sreenath/15min', '_blank')}
                className="px-6 py-3 glass text-[#00D9FF] font-semibold rounded-lg hover:bg-white/20 transition-colors"
              >
                Schedule 15-min Intro
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[#00D9FF] rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-[#00D9FF] rounded-full"
          />
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
