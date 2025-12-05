'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { resumeData } from '@/data/resume'

export function InfiniteSkills() {
  const [skills, setSkills] = useState<string[]>([])

  useEffect(() => {
    // Flatten all skills into one array
    const allSkills = resumeData.skills.flatMap(category => category.items)
    // Duplicate for infinite scroll
    setSkills([...allSkills, ...allSkills, ...allSkills])
  }, [])

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-4 gradient-text text-3d">
            Technical Skills
          </h2>
          <p className="text-lg text-white">
            Technologies I work with
          </p>
        </motion.div>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{
              x: [0, -((skills.length / 3) * 200)],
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
            {skills.map((skill, idx) => (
              <motion.div
                key={`${skill}-${idx}`}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex-shrink-0 px-8 py-4 glass rounded-full text-white font-semibold hover:shadow-[0_0_30px_rgba(0,217,255,0.4)] transition-all"
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

