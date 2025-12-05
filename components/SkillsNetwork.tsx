'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { resumeData } from '@/data/resume'
import * as d3 from 'd3'
import { ParticleBackground } from './ParticleBackground'

export function SkillsNetwork() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!inView || !svgRef.current) return

    try {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion) return

      const svg = d3.select(svgRef.current)
      svg.selectAll('*').remove()

      const width = svgRef.current.clientWidth || 800
      const height = 400

      if (width === 0) return // Don't render if width is 0

      svg.attr('width', width).attr('height', height)

    // Create nodes from all skills
    const nodes = resumeData.skills.flatMap((category, catIdx) =>
      category.items.map((skill, skillIdx) => ({
        id: `${catIdx}-${skillIdx}`,
        name: skill,
        category: category.category,
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
      }))
    )

    // Create links between skills in the same category
    const links: Array<{ source: number; target: number }> = []
    let nodeIndex = 0
    resumeData.skills.forEach((category) => {
      const categoryNodes = category.items.map((_, idx) => nodeIndex + idx)
      categoryNodes.forEach((node, idx) => {
        if (idx < categoryNodes.length - 1) {
          links.push({ source: node, target: categoryNodes[idx + 1] })
        }
      })
      nodeIndex += category.items.length
    })

    const simulation = d3
      .forceSimulation(nodes as any)
      .force('charge', d3.forceManyBody().strength(-300))
      .force('link', d3.forceLink(links).id((d: any) => d.id).distance(100))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(30))
      .alphaDecay(0.02) // Slow down the simulation
      .alphaTarget(0) // Stop when stable

    const link = svg
      .append('g')
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('stroke', '#00F5FF')
      .attr('stroke-opacity', 0.3)
      .attr('stroke-width', 1)

    const node = svg
      .append('g')
      .selectAll('circle')
      .data(nodes)
      .enter()
      .append('circle')
      .attr('r', 8)
      .attr('fill', (d: any) => {
        if (d.category === 'Programming') return '#00F5FF'
        if (d.category === 'Tools') return '#FF00FF'
        return '#FF6B6B'
      })
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseover', function (event, d: any) {
        d3.select(this).attr('r', 12)
        // Show tooltip
        const tooltip = svg
          .append('text')
          .attr('x', d.x)
          .attr('y', d.y - 15)
          .attr('text-anchor', 'middle')
          .attr('fill', '#fff')
          .attr('font-size', '12px')
          .attr('font-weight', 'bold')
          .text(d.name)
        tooltip.attr('id', 'tooltip')
      })
      .on('mouseout', function () {
        d3.select(this).attr('r', 8)
        svg.select('#tooltip').remove()
      })

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y)

      node.attr('cx', (d: any) => d.x).attr('cy', (d: any) => d.y)
    })

    // Stop simulation after it stabilizes
    simulation.on('end', () => {
      // Simulation ended
    })

      // Cleanup function
      return () => {
        try {
          simulation.stop()
          svg.selectAll('*').remove()
        } catch (e) {
          // Ignore cleanup errors
        }
      }
    } catch (error) {
      console.error('Error rendering skills network:', error)
    }
  }, [inView])

  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -25])
  const rotateZ = useTransform(scrollYProgress, [0, 1], [0, 2])

  return (
    <motion.section 
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-dark-surface"
      style={{ y, rotateZ }}
    >
      <ParticleBackground />
      <div className="container mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-4 gradient-text">
            Technical Skills
          </h2>
          <p className="text-lg text-white">
            Interactive skill network - click to filter projects
          </p>
        </motion.div>

        {/* Skills Network Visualization */}
        <motion.div 
          className="mb-12"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="glass rounded-xl p-8 overflow-hidden hover:shadow-[0_0_40px_rgba(0,217,255,0.3)]">
            <svg ref={svgRef} className="w-full h-[400px]" />
          </div>
        </motion.div>

        {/* Skills by Category */}
        <div className="grid md:grid-cols-3 gap-8">
          {resumeData.skills.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.1, duration: 0.6, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="glass rounded-xl p-6 hover:shadow-[0_0_30px_rgba(0,217,255,0.3)]"
            >
              <h3 className="text-xl font-bold mb-4 text-white">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, skillIdx) => (
                  <motion.button
                    key={skillIdx}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(selectedCategory === skill ? null : skill)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === skill
                        ? 'bg-accent-primary text-dark-bg'
                        : 'bg-accent-primary/20 text-accent-primary hover:bg-accent-primary/30'
                    }`}
                  >
                    {skill}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

