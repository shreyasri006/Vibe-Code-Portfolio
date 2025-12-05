'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { resumeData } from '@/data/resume'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { ProjectPreview3D } from './ProjectPreview3D'
import { ParticleBackground } from './ParticleBackground'

export function InfiniteProjects() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [projects, setProjects] = useState(resumeData.projects)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  // Duplicate projects for infinite scroll
  useEffect(() => {
    setProjects([...resumeData.projects, ...resumeData.projects, ...resumeData.projects])
  }, [])

  const y = useTransform(scrollYProgress, [0, 1], [0, -100])
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 360])

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-dark-bg overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-4 gradient-text">
            Projects
          </h2>
          <p className="text-lg text-white">
            Building innovative solutions with cutting-edge technology
          </p>
        </motion.div>

        <div ref={containerRef} className="relative overflow-hidden">
          <motion.div
            className="flex gap-8"
            style={{ y }}
            animate={{
              x: [0, -((projects.length / 3) * 400)],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear',
              },
            }}
          >
            {projects.map((project, idx) => (
              <motion.div
                key={`${project.title}-${idx}`}
                className="flex-shrink-0 w-80 lg:w-96"
                style={{ rotateY }}
              >
                <motion.div
                  whileHover={{ y: -10, rotateY: 5, rotateX: 5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="glass rounded-xl overflow-hidden h-full flex flex-col cursor-pointer hover:shadow-[0_0_40px_rgba(0,217,255,0.4)]"
                >
                  {/* 3D Preview */}
                  <div className="h-48 bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 relative overflow-hidden">
                    <Canvas
                      className="w-full h-full"
                      gl={{ antialias: true, alpha: true }}
                      dpr={[1, 2]}
                    >
                      <PerspectiveCamera makeDefault position={[0, 0, 3]} />
                      <ambientLight intensity={0.5} />
                      <pointLight position={[5, 5, 5]} intensity={1} />
                      <ProjectPreview3D />
                      <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        autoRotate
                        autoRotateSpeed={1}
                      />
                    </Canvas>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-white mb-4 flex-1">
                      {project.description}
                    </p>
                    
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.slice(0, 4).map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 text-xs font-medium bg-accent-primary/20 text-accent-primary rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="px-3 py-1 text-xs font-medium text-white/70">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Date */}
                    <p className="text-sm text-white/80">
                      {project.startDate} - {project.endDate}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

