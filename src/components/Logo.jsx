import React from 'react'
import { motion } from 'framer-motion'

const Logo = ({ size = 'large', animate = false }) => {
  const sizes = {
    small: { container: 'w-10 h-10', text: 'text-lg' },
    medium: { container: 'w-16 h-16', text: 'text-2xl' },
    large: { container: 'w-24 h-24', text: 'text-4xl' }
  }

  const currentSize = sizes[size]

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        className={`${currentSize.container} relative flex items-center justify-center`}
        animate={animate ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Outer glow circle */}
        <div className="absolute inset-0 rounded-full bg-accent-primary/20 blur-xl animate-pulse-slow" />

        {/* Main circle */}
        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-accent-primary to-accent-primary/70 flex items-center justify-center shadow-lg">
          {/* Owl eyes */}
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-bg-base animate-glow" />
            <div className="w-2 h-2 rounded-full bg-bg-base animate-glow" style={{ animationDelay: '0.1s' }} />
          </div>
        </div>
      </motion.div>

      {size === 'large' && (
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="font-header text-3xl font-bold text-text-primary tracking-wide">
            Night Owl
          </h1>
          <p className="font-body text-text-secondary text-sm mt-1 tracking-wider">
            Safe Rides After Dark
          </p>
        </motion.div>
      )}
    </div>
  )
}

export default Logo
