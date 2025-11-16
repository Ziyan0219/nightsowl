import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Flashlight, Camera, CheckCircle2 } from 'lucide-react'

const QRScanner = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const route = location.state?.route
  const destination = location.state?.destination

  const [isScanning, setIsScanning] = useState(true)
  const [scanSuccess, setScanSuccess] = useState(false)
  const [flashlightOn, setFlashlightOn] = useState(false)

  // Simulate successful scan after 3 seconds (for demo)
  useEffect(() => {
    const timer = setTimeout(() => {
      handleScanSuccess()
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleScanSuccess = () => {
    setIsScanning(false)
    setScanSuccess(true)

    // Navigate to active ride after 1.5 seconds
    setTimeout(() => {
      navigate('/ride', { state: { route, destination } })
    }, 1500)
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Camera view background */}
      <div className="absolute inset-0 bg-black">
        {/* Simulated camera feed with noise */}
        <div className="absolute inset-0 bg-gradient-to-br from-bg-base to-bg-elevated opacity-90" />
        <div className="absolute inset-0 noise-overlay opacity-20" />

        {/* Scanning line animation */}
        {isScanning && (
          <motion.div
            className="absolute left-0 right-0 h-0.5 bg-accent-primary shadow-lg shadow-accent-primary/50"
            style={{ top: '30%' }}
            animate={{ top: ['30%', '70%', '30%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
        )}
      </div>

      {/* Top Bar */}
      <motion.div
        className="relative z-20 px-4 pt-6 pb-4"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/routes')}
            className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center border border-white/10"
          >
            <X size={24} className="text-white" />
          </button>

          <button
            onClick={() => setFlashlightOn(!flashlightOn)}
            className={`w-12 h-12 rounded-full backdrop-blur-sm flex items-center justify-center border transition-all ${
              flashlightOn
                ? 'bg-accent-primary border-accent-primary'
                : 'bg-black/50 border-white/10'
            }`}
          >
            <Flashlight size={24} className={flashlightOn ? 'text-bg-base' : 'text-white'} />
          </button>
        </div>
      </motion.div>

      {/* Scanning Frame */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-[70%] max-w-sm aspect-square">
          {/* Semi-transparent overlay outside frame */}
          <div className="absolute inset-0 -m-[50vw]">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <mask id="scanMask">
                  <rect width="100" height="100" fill="white" />
                  <rect x="25" y="25" width="50" height="50" fill="black" />
                </mask>
              </defs>
              <rect width="100" height="100" fill="black" opacity="0.7" mask="url(#scanMask)" />
            </svg>
          </div>

          {/* Scanning corners */}
          <AnimatePresence>
            {isScanning && (
              <>
                {/* Top-left corner */}
                <motion.div
                  className="absolute top-0 left-0 w-16 h-16 border-l-4 border-t-4 border-accent-primary rounded-tl-2xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                />
                {/* Top-right corner */}
                <motion.div
                  className="absolute top-0 right-0 w-16 h-16 border-r-4 border-t-4 border-accent-primary rounded-tr-2xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.1 }}
                />
                {/* Bottom-left corner */}
                <motion.div
                  className="absolute bottom-0 left-0 w-16 h-16 border-l-4 border-b-4 border-accent-primary rounded-bl-2xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.2 }}
                />
                {/* Bottom-right corner */}
                <motion.div
                  className="absolute bottom-0 right-0 w-16 h-16 border-r-4 border-b-4 border-accent-primary rounded-br-2xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.3 }}
                />

                {/* Pulsing glow */}
                <motion.div
                  className="absolute inset-0 border-2 border-accent-primary/30 rounded-2xl"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </>
            )}
          </AnimatePresence>

          {/* Success checkmark */}
          <AnimatePresence>
            {scanSuccess && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
              >
                <div className="w-32 h-32 rounded-full bg-accent-safe flex items-center justify-center shadow-2xl shadow-accent-safe/50">
                  <CheckCircle2 size={64} className="text-white" strokeWidth={3} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Instruction Text */}
      <motion.div
        className="absolute bottom-32 left-0 right-0 px-8 text-center"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <AnimatePresence mode="wait">
          {isScanning ? (
            <motion.div
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Camera className="w-12 h-12 mx-auto mb-4 text-accent-primary" />
              <h2 className="font-header text-2xl font-bold text-white mb-2">
                Scan Moped QR Code
              </h2>
              <p className="font-body text-white/70 text-sm">
                Position the QR code within the frame
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <h2 className="font-header text-2xl font-bold text-accent-safe mb-2">
                Moped Unlocked!
              </h2>
              <p className="font-body text-white/70 text-sm">
                Starting your ride...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Bottom hint */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="bg-black/50 backdrop-blur-sm rounded-xl p-4 border border-white/10">
          <p className="font-body text-white/60 text-xs text-center">
            QR code located on the moped's handlebar
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default QRScanner
