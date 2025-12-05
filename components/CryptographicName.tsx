'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/~`'

function generateRandomString(length: number): string {
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

export function CryptographicName({ name }: { name: string }) {
  const [displayText, setDisplayText] = useState('')
  const [isDecrypting, setIsDecrypting] = useState(true)

  useEffect(() => {
    let interval: NodeJS.Timeout
    let iterations = 0
    const maxIterations = 20

    const decrypt = () => {
      if (iterations < maxIterations) {
        setDisplayText(generateRandomString(name.length))
        iterations++
      } else {
        clearInterval(interval)
        // Start revealing the actual name character by character
        let charIndex = 0
        const revealInterval = setInterval(() => {
          if (charIndex < name.length) {
            setDisplayText(name.slice(0, charIndex + 1) + generateRandomString(name.length - charIndex - 1))
            charIndex++
          } else {
            clearInterval(revealInterval)
            setDisplayText(name)
            setIsDecrypting(false)
          }
        }, 80)
      }
    }

    interval = setInterval(decrypt, 100)

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [name])

  return (
    <motion.span
      className="font-mono text-white"
      style={{ color: '#ffffff' }}
      animate={{
        textShadow: isDecrypting
          ? ['0 0 10px #00D9FF', '0 0 20px #00D9FF', '0 0 10px #00D9FF']
          : '0 0 20px rgba(0, 217, 255, 0.5)',
      }}
      transition={{ duration: 0.3, repeat: isDecrypting ? Infinity : 0 }}
    >
      {displayText || name}
    </motion.span>
  )
}

