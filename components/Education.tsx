'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { resumeData } from '@/data/resume'
import { useRef } from 'react'

export function Education() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -20])

  return (
    <motion.section 
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#111111]"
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
            Education
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6, type: 'spring', stiffness: 100 }}
            whileHover={{ scale: 1.02, rotateY: 5 }}
            className="glass rounded-2xl p-8 lg:p-12 hover:shadow-[0_0_40px_rgba(0,217,255,0.3)]"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  {resumeData.education.institution}
                </h3>
                <p className="text-xl text-[#00D9FF] font-semibold mb-1">
                  {resumeData.education.degree}
                </p>
                {resumeData.education.minor && (
                  <p className="text-lg text-white/90">
                    Minor: {resumeData.education.minor}
                  </p>
                )}
              </div>
              <div className="text-right">
                <p className="text-sm text-white/80 mb-1">
                  {resumeData.education.location}
                </p>
                <p className="text-lg font-semibold text-white">
                  Expected {resumeData.education.expectedGraduation}
                </p>
                <p className="text-sm text-white/80 mt-1">
                  GPA: {resumeData.education.gpa}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <h4 className="text-lg font-semibold mb-4 text-white">
                Relevant Coursework
              </h4>
              <div className="flex flex-wrap gap-2">
                {resumeData.education.coursework.map((course, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + idx * 0.05, duration: 0.3 }}
                    className="px-4 py-2 bg-[#00D9FF]/20 text-[#00D9FF] rounded-lg text-sm font-medium"
                  >
                    {course}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
