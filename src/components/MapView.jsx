import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Navigation, MapPin } from 'lucide-react'

// Mock moped data
const mockMopeds = [
  { id: 1, lat: 40.7580, lng: -73.9855, battery: 85, distance: '0.2 mi' },
  { id: 2, lat: 40.7590, lng: -73.9845, battery: 92, distance: '0.3 mi' },
  { id: 3, lat: 40.7570, lng: -73.9865, battery: 78, distance: '0.4 mi' },
  { id: 4, lat: 40.7585, lng: -73.9840, battery: 95, distance: '0.5 mi' },
  { id: 5, lat: 40.7575, lng: -73.9870, battery: 68, distance: '0.6 mi' },
]

const MapView = ({ onMopedSelect }) => {
  const [selectedMoped, setSelectedMoped] = useState(null)

  const handleMopedClick = (moped) => {
    setSelectedMoped(moped)
  }

  return (
    <div className="relative w-full h-full bg-bg-elevated">
      {/* Dark map background with subtle grid */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Simulated map with dark theme */}
        <div className="absolute inset-0 bg-gradient-to-br from-bg-elevated to-bg-base">
          {/* Grid lines to simulate map */}
          <svg className="absolute inset-0 w-full h-full opacity-10">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-text-tertiary" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Simulated streets */}
          <div className="absolute inset-0">
            <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-text-tertiary/20" />
            <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-text-tertiary/20" />
            <div className="absolute left-1/3 top-0 bottom-0 w-0.5 bg-text-tertiary/20" />
            <div className="absolute left-2/3 top-0 bottom-0 w-0.5 bg-text-tertiary/20" />
          </div>

          {/* User location indicator */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            {/* Pulsing outer ring */}
            <div className="absolute inset-0 w-12 h-12 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
              <motion.div
                className="w-full h-full rounded-full bg-accent-primary/30"
                animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            {/* User dot */}
            <div className="relative w-4 h-4 rounded-full bg-accent-primary border-2 border-white shadow-lg" />
          </motion.div>

          {/* Moped markers */}
          {mockMopeds.map((moped, index) => {
            const position = {
              top: `${30 + index * 10}%`,
              left: `${25 + index * 15}%`
            }

            return (
              <motion.div
                key={moped.id}
                className="absolute cursor-pointer"
                style={position}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                onClick={() => handleMopedClick(moped)}
              >
                {/* Pulsing animation */}
                <motion.div
                  className="absolute inset-0 w-8 h-8 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2
                  }}
                >
                  <div className="w-full h-full rounded-full bg-accent-safe/40" />
                </motion.div>

                {/* Moped icon */}
                <div
                  className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all ${selectedMoped?.id === moped.id
                      ? 'bg-accent-primary scale-125 shadow-lg shadow-accent-primary/50'
                      : 'bg-accent-safe hover:bg-accent-primary hover:scale-110'
                    }`}
                >
                  <span className="text-bg-base text-xs font-bold">🛴</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* My Location Button */}
      <motion.button
        className="absolute bottom-24 right-4 w-12 h-12 rounded-full bg-bg-card backdrop-blur-sm border border-text-tertiary/20 flex items-center justify-center shadow-lg hover:bg-bg-elevated transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
      >
        <Navigation size={20} className="text-accent-primary" />
      </motion.button>

      {/* Selected Moped Info Card */}
      {selectedMoped && (
        <motion.div
          className="absolute bottom-24 left-4 right-4 bg-bg-card/90 backdrop-blur-md rounded-lg p-4 border border-accent-primary/30 shadow-lg"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-header text-lg font-bold text-text-primary">
                Moped #{selectedMoped.id}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <MapPin size={14} className="text-accent-safe" />
                <span className="text-text-secondary text-sm font-body">
                  {selectedMoped.distance} away
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-xl font-medium text-accent-safe">
                {selectedMoped.battery}%
              </div>
              <div className="text-text-tertiary text-xs">Battery</div>
            </div>
          </div>
          <motion.button
            className="w-full mt-3 bg-accent-primary text-bg-base py-2 rounded-lg font-body font-medium hover:shadow-lg transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onMopedSelect(selectedMoped)}
          >
            Reserve This Moped
          </motion.button>
        </motion.div>
      )}
    </div>
  )
}

export default MapView
