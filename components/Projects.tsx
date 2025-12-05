'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { resumeData } from '@/data/resume'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { ProjectPreview3D } from './ProjectPreview3D'

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -30])

  return (
    <motion.section 
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]"
      style={{ y }}
    >
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-4 gradient-text text-3d">
            Projects
          </h2>
          <p className="text-lg text-white">
            Building innovative solutions with cutting-edge technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resumeData.projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -10, rotateY: 5, rotateX: 5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass rounded-xl overflow-hidden h-full flex flex-col cursor-pointer hover:shadow-[0_0_40px_rgba(0,217,255,0.4)]"
                onClick={() => setSelectedProject(selectedProject === idx ? null : idx)}
              >
                {/* 3D Preview */}
                <div className="h-48 bg-gradient-to-br from-[#00D9FF]/20 to-[#8B5CF6]/20 relative overflow-hidden">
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
                  <p className="text-white/90 mb-4 flex-1">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.slice(0, 4).map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-3 py-1 text-xs font-medium bg-[#00D9FF]/20 text-[#00D9FF] rounded-full"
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
        </div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8"
              >
                {selectedProject !== null && (
                  <>
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="text-3xl font-bold text-white">
                        {resumeData.projects[selectedProject].title}
                      </h3>
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="text-white/50 hover:text-white text-2xl"
                        aria-label="Close"
                      >
                        ×
                      </button>
                    </div>
                    
                    <p className="text-white/90 mb-6">
                      {resumeData.projects[selectedProject].description}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold mb-3 text-white">
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {resumeData.projects[selectedProject].bullets.map((bullet, bulletIdx) => (
                          <li
                            key={bulletIdx}
                            className="flex items-start gap-3 text-white/90"
                          >
                            <span className="text-[#00D9FF] mt-1.5">▹</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold mb-3 text-white">
                        Tech Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {resumeData.projects[selectedProject].techStack.map((tech, techIdx) => (
                          <span
                            key={techIdx}
                            className="px-4 py-2 bg-[#00D9FF]/20 text-[#00D9FF] rounded-lg font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
