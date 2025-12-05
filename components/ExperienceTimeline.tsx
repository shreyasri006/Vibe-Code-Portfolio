'use client'

import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { resumeData } from '@/data/resume'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import { Scroll3DObject } from './Scroll3DEffect'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])
  const y = useTransform(scrollYProgress, [0, 1], [0, -50])
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!inView) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const cards = containerRef.current?.querySelectorAll('.timeline-card')
    if (cards) {
      gsap.fromTo(
        cards,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }
  }, [inView])

  return (
    <motion.section
      ref={containerRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#111111]"
      style={{ y }}
    >
      {/* 3D Scroll Object */}
      <div className="absolute top-20 right-10 w-64 h-64 opacity-20 pointer-events-none hidden lg:block z-0">
        <Canvas
          className="w-full h-full"
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={1} />
          <pointLight position={[-5, -5, -5]} intensity={0.5} color="#00D9FF" />
          <Scroll3DObject />
        </Canvas>
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-4 gradient-text text-3d">
            Experience
          </h2>
          <p className="text-lg text-white">
            Building impactful solutions across AI, data engineering, and software development
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00D9FF] via-[#8B5CF6] to-[#00D9FF]" />
          <motion.div
            className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#00D9FF]"
            style={{
              scaleY: pathLength,
              transformOrigin: 'top',
            }}
          />

          {/* Timeline items */}
          <div className="space-y-12">
            {resumeData.experience.map((exp, idx) => (
              <motion.div
                key={idx}
                className="timeline-card relative pl-20"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-100px' }}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-2 w-4 h-4 rounded-full bg-[#00D9FF] border-4 border-[#111111] z-10 shadow-[0_0_20px_rgba(0,217,255,0.5)]" />
                
                {/* Content card */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 10, rotateY: 5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="glass rounded-xl p-6 lg:p-8 hover:border-[#00D9FF]/50 transition-all hover:shadow-[0_0_30px_rgba(0,217,255,0.3)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-lg text-[#00D9FF] font-semibold">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-white/80">
                        {exp.location}
                      </p>
                      <p className="text-sm font-medium text-white">
                        {exp.startDate} - {exp.endDate}
                      </p>
                    </div>
                  </div>
                  
                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, bulletIdx) => (
                      <motion.li
                        key={bulletIdx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: bulletIdx * 0.1, type: 'spring', stiffness: 100 }}
                        className="flex items-start gap-3 text-white"
                      >
                        <span className="text-[#00D9FF] mt-1.5">▹</span>
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
