import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, Search } from 'lucide-react'
import Logo from '../components/Logo'
import MapView from '../components/MapView'
import BottomSheet from '../components/BottomSheet'

const Home = () => {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedMoped, setSelectedMoped] = useState(null)

  const handleMopedSelect = (moped) => {
    setSelectedMoped(moped)
    // Navigate to destination input screen
    navigate('/destination')
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Top Bar */}
      <motion.div
        className="absolute top-0 left-0 right-0 z-30 bg-bg-card/80 backdrop-blur-md border-b border-text-tertiary/10"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Logo size="small" />
            <div>
              <h1 className="font-header text-lg font-bold text-text-primary">
                Night Owl
              </h1>
              <p className="text-text-tertiary text-xs font-body">
                Safe rides nearby
              </p>
            </div>
          </div>

          {/* Search and Menu */}
          <div className="flex items-center gap-2">
            <motion.button
              className="w-10 h-10 rounded-full bg-bg-elevated flex items-center justify-center hover:bg-accent-primary/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Search size={20} className="text-text-secondary" />
            </motion.button>

            <motion.button
              className="w-10 h-10 rounded-full bg-bg-elevated flex items-center justify-center hover:bg-accent-primary/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu size={20} className="text-text-secondary" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Map View */}
      <div className="absolute inset-0 pt-16">
        <MapView onMopedSelect={handleMopedSelect} />
      </div>

      {/* Bottom Sheet */}
      <BottomSheet onMopedSelect={handleMopedSelect} />

      {/* Menu Drawer */}
      {isMenuOpen && <MenuDrawer onClose={() => setIsMenuOpen(false)} />}
    </div>
  )
}

const MenuDrawer = ({ onClose }) => {
  const menuItems = [
    { icon: '👤', label: 'Profile', color: 'text-accent-primary' },
    { icon: '💳', label: 'Payment Methods', color: 'text-accent-safe' },
    { icon: '🕐', label: 'Ride History', color: 'text-accent-caution' },
    { icon: '🛡️', label: 'Safety Settings', color: 'text-accent-primary' },
    { icon: '❓', label: 'Help & Support', color: 'text-text-secondary' },
    { icon: '🚪', label: 'Sign Out', color: 'text-accent-alert' },
  ]

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Drawer */}
      <motion.div
        className="absolute top-0 right-0 bottom-0 w-80 bg-bg-card/95 backdrop-blur-md border-l border-text-tertiary/10 shadow-2xl z-50 overflow-y-auto"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      >
        {/* Profile Section */}
        <div className="p-6 border-b border-text-tertiary/10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-primary to-accent-primary/70 flex items-center justify-center">
              <span className="text-2xl">👤</span>
            </div>
            <div>
              <h2 className="font-header text-lg font-bold text-text-primary">
                John Doe
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-text-secondary text-sm font-body">
                  Premium Member
                </span>
                <span className="text-accent-safe text-xs">✓</span>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="py-4">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.label}
              className="w-full flex items-center gap-4 px-6 py-4 hover:bg-bg-elevated/50 transition-colors"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ x: 5 }}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className={`font-body text-base ${item.color}`}>
                {item.label}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Version Info */}
        <div className="absolute bottom-6 left-6 right-6">
          <p className="text-text-tertiary text-xs font-body text-center">
            Night Owl v1.0.0
          </p>
          <p className="text-text-tertiary text-xs font-body text-center mt-1">
            © 2025 Night Owl Inc.
          </p>
        </div>
      </motion.div>
    </>
  )
}

export default Home
