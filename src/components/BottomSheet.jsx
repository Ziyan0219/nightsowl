import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronUp, MapPin, Battery } from 'lucide-react'

const mockMopeds = [
  { id: 1, distance: '0.2 mi', battery: 85, eta: '2 min walk' },
  { id: 2, distance: '0.3 mi', battery: 92, eta: '3 min walk' },
  { id: 3, distance: '0.4 mi', battery: 78, eta: '4 min walk' },
  { id: 4, distance: '0.5 mi', battery: 95, eta: '5 min walk' },
  { id: 5, distance: '0.6 mi', battery: 68, eta: '6 min walk' },
]

const BottomSheet = ({ onMopedSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="absolute inset-0 bg-black/50 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExpanded(false)}
          />
        )}
      </AnimatePresence>

      {/* Bottom Sheet */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 bg-bg-card rounded-t-3xl shadow-2xl z-20"
        initial={{ y: '75%' }}
        animate={{ y: isExpanded ? 0 : '75%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.1}
        onDragEnd={(e, { offset, velocity }) => {
          if (offset.y > 100 || velocity.y > 500) {
            setIsExpanded(false)
          } else if (offset.y < -100 || velocity.y < -500) {
            setIsExpanded(true)
          }
        }}
      >
        {/* Handle */}
        <div className="flex justify-center py-3">
          <div className="w-12 h-1.5 bg-text-tertiary/30 rounded-full" />
        </div>

        {/* Header */}
        <div
          className="px-6 pb-4 cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-header text-xl font-bold text-text-primary">
                {mockMopeds.length} Available Mopeds
              </h2>
              <p className="text-text-secondary text-sm font-body mt-1">
                Tap to see full list
              </p>
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronUp className="text-accent-primary" size={24} />
            </motion.div>
          </div>
        </div>

        {/* Preview Card (when collapsed) */}
        {!isExpanded && (
          <motion.div
            className="px-6 pb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MopedCard moped={mockMopeds[0]} onSelect={onMopedSelect} />
          </motion.div>
        )}

        {/* Full List (when expanded) */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              className="px-6 pb-6 max-h-[60vh] overflow-y-auto"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="space-y-3">
                {mockMopeds.map((moped, index) => (
                  <motion.div
                    key={moped.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <MopedCard moped={moped} onSelect={onMopedSelect} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}

const MopedCard = ({ moped, onSelect }) => {
  return (
    <motion.div
      className="bg-bg-elevated/50 backdrop-blur-sm rounded-lg p-4 border border-text-tertiary/10 hover:border-accent-primary/30 transition-all cursor-pointer"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(moped)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-accent-safe/20 rounded-full flex items-center justify-center">
            <span className="text-2xl">🛴</span>
          </div>
          <div>
            <h3 className="font-header text-base font-bold text-text-primary">
              Moped #{moped.id}
            </h3>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1">
                <MapPin size={12} className="text-accent-safe" />
                <span className="text-text-secondary text-xs font-body">
                  {moped.distance}
                </span>
              </div>
              <div className="text-text-tertiary text-xs">•</div>
              <span className="text-text-secondary text-xs font-body">
                {moped.eta}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 justify-end">
            <Battery
              size={16}
              className={
                moped.battery > 80
                  ? 'text-safety-excellent'
                  : moped.battery > 50
                    ? 'text-safety-good'
                    : 'text-safety-moderate'
              }
            />
            <span className="font-mono text-lg font-medium text-text-primary">
              {moped.battery}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default BottomSheet
