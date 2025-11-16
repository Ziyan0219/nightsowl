import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Navigation, Clock, Share2, Phone, AlertCircle, XCircle, CheckCircle } from 'lucide-react'

const ActiveRide = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const route = location.state?.route || { distance: '2.4 mi', duration: '12 min' }
  const destination = location.state?.destination || { name: 'Destination' }

  const [timeElapsed, setTimeElapsed] = useState(0)
  const [distanceRemaining, setDistanceRemaining] = useState(2.4)
  const [currentSpeed, setCurrentSpeed] = useState(15)
  const [etaMinutes, setEtaMinutes] = useState(12)
  const [showEndRideModal, setShowEndRideModal] = useState(false)

  // Simulate ride progress
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1)
      setDistanceRemaining(prev => Math.max(0, prev - 0.02))
      setCurrentSpeed(12 + Math.random() * 6) // 12-18 mph
      setEtaMinutes(prev => Math.max(0, prev - 0.1))
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleEndRide = () => {
    navigate('/ride-complete', { state: { route, destination, timeElapsed, distance: 2.4 - distanceRemaining } })
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Background - Map View */}
      <div className="absolute inset-0 bg-bg-elevated">
        <div className="absolute inset-0 bg-gradient-to-br from-bg-elevated to-bg-base">
          {/* Simulated map grid */}
          <svg className="absolute inset-0 w-full h-full opacity-10">
            <defs>
              <pattern id="ride-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-text-tertiary" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ride-grid)" />
          </svg>

          {/* Route path */}
          <svg className="absolute inset-0 w-full h-full">
            <motion.path
              d="M 50% 90% L 50% 60% Q 50% 40%, 70% 30% L 80% 10%"
              fill="none"
              stroke="#26de81"
              strokeWidth="4"
              strokeDasharray="8,4"
              opacity="0.6"
            />
          </svg>

          {/* Current position marker */}
          <motion.div
            className="absolute"
            style={{ left: '50%', top: '70%' }}
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              {/* Pulsing outer ring */}
              <motion.div
                className="absolute inset-0 w-16 h-16 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"
                animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-full h-full rounded-full bg-accent-primary/40" />
              </motion.div>
              {/* Moped icon */}
              <div className="relative w-12 h-12 rounded-full bg-accent-primary flex items-center justify-center shadow-lg shadow-accent-primary/50">
                <span className="text-2xl">🛴</span>
              </div>
            </div>
          </motion.div>

          {/* Destination marker */}
          <div className="absolute" style={{ left: '80%', top: '10%' }}>
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              <div className="w-8 h-8 rounded-full bg-accent-safe border-2 border-white shadow-lg" />
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar at Top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-bg-elevated z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="h-full bg-accent-safe"
          initial={{ width: '0%' }}
          animate={{ width: `${((2.4 - distanceRemaining) / 2.4) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </motion.div>

      {/* Top Stats Card */}
      <motion.div
        className="absolute top-6 left-4 right-4 bg-bg-card/90 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-accent-primary/20 z-20"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-text-secondary text-xs font-body mb-1">Riding to</p>
            <h2 className="font-header text-lg font-bold text-text-primary">
              {destination.name}
            </h2>
          </div>
          <div className="text-right">
            <p className="text-text-secondary text-xs font-body mb-1">ETA</p>
            <p className="font-mono text-xl font-bold text-accent-safe">
              {Math.ceil(etaMinutes)} min
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <StatBox
            icon={Navigation}
            label="Remaining"
            value={`${distanceRemaining.toFixed(1)} mi`}
          />
          <StatBox
            icon={Clock}
            label="Time"
            value={formatTime(timeElapsed)}
          />
          <StatBox
            icon="🛴"
            label="Speed"
            value={`${currentSpeed.toFixed(0)} mph`}
          />
        </div>
      </motion.div>

      {/* Quick Actions - Side Buttons */}
      <motion.div
        className="absolute right-4 top-1/2 -translate-y-1/2 space-y-3 z-20"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <QuickActionButton
          icon={Share2}
          label="Share"
          color="bg-accent-safe"
        />
        <QuickActionButton
          icon={Phone}
          label="Emergency"
          color="bg-accent-alert"
        />
        <QuickActionButton
          icon={AlertCircle}
          label="Help"
          color="bg-accent-caution"
        />
      </motion.div>

      {/* End Ride Button */}
      <motion.div
        className="absolute bottom-8 left-4 right-4 z-20"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <button
          onClick={() => setShowEndRideModal(true)}
          className="w-full bg-accent-alert/20 backdrop-blur-sm border-2 border-accent-alert text-accent-alert py-4 rounded-2xl font-header text-lg font-bold hover:bg-accent-alert/30 transition-all flex items-center justify-center gap-2"
        >
          <XCircle size={24} />
          End Ride
        </button>
      </motion.div>

      {/* End Ride Confirmation Modal */}
      <AnimatePresence>
        {showEndRideModal && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm z-30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEndRideModal(false)}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-sm bg-bg-card rounded-2xl p-6 z-40 border-2 border-accent-alert/30"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-accent-alert/20 flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="text-accent-alert" size={32} />
                </div>
                <h3 className="font-header text-xl font-bold text-text-primary mb-2">
                  End This Ride?
                </h3>
                <p className="font-body text-text-secondary text-sm">
                  You're still {distanceRemaining.toFixed(1)} mi away from your destination
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleEndRide}
                  className="w-full bg-accent-alert text-white py-3 rounded-xl font-body font-medium hover:shadow-lg transition-all"
                >
                  Yes, End Ride
                </button>
                <button
                  onClick={() => setShowEndRideModal(false)}
                  className="w-full bg-bg-elevated text-text-primary py-3 rounded-xl font-body font-medium hover:bg-bg-elevated/70 transition-all"
                >
                  Continue Riding
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

const StatBox = ({ icon: Icon, label, value }) => {
  const isEmoji = typeof Icon === 'string'

  return (
    <div className="bg-bg-elevated/50 rounded-lg p-2 text-center">
      <div className="flex justify-center mb-1">
        {isEmoji ? (
          <span className="text-lg">{Icon}</span>
        ) : (
          <Icon size={16} className="text-text-tertiary" />
        )}
      </div>
      <p className="font-mono text-sm font-bold text-text-primary mb-0.5">
        {value}
      </p>
      <p className="text-text-tertiary text-xs font-body">
        {label}
      </p>
    </div>
  )
}

const QuickActionButton = ({ icon: Icon, label, color }) => {
  return (
    <motion.button
      className={`w-14 h-14 ${color} rounded-full flex flex-col items-center justify-center shadow-lg hover:scale-110 transition-all`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <Icon size={20} className="text-white" />
    </motion.button>
  )
}

export default ActiveRide
