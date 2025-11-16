import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin, Clock, Home, Briefcase, X } from 'lucide-react'

const recentLocations = [
  { id: 1, name: 'Central Park West', address: '81st Street, New York', icon: Clock },
  { id: 2, name: 'Brooklyn Bridge', address: 'Brooklyn, NY 11201', icon: Clock },
]

const savedPlaces = [
  { id: 3, name: 'Home', address: '123 Main St, New York, NY', icon: Home },
  { id: 4, name: 'Work', address: '456 Business Ave, New York, NY', icon: Briefcase },
]

const suggestions = [
  { id: 5, name: 'Times Square', address: 'Manhattan, NY 10036' },
  { id: 6, name: 'Empire State Building', address: '350 5th Ave, New York, NY' },
  { id: 7, name: 'Madison Square Garden', address: '4 Pennsylvania Plaza, NY' },
]

const Destination = () => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

  const handleDestinationSelect = (location) => {
    navigate('/routes', { state: { destination: location } })
  }

  const handleCurrentLocation = () => {
    navigate('/routes', { state: { destination: { name: 'Current Location' } } })
  }

  const filteredSuggestions = searchQuery
    ? suggestions.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.address.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : suggestions

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-night" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Dimmed map background */}
      <div className="absolute inset-0 bg-bg-base/80 backdrop-blur-sm" />

      {/* Top Bar */}
      <motion.div
        className="relative z-20 px-4 pt-6 pb-4"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/home')}
            className="w-10 h-10 rounded-full bg-bg-elevated flex items-center justify-center"
          >
            <X size={20} className="text-text-secondary" />
          </button>

          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
            <motion.input
              type="text"
              placeholder="Where to?"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setShowSuggestions(true)
              }}
              onFocus={() => setShowSuggestions(true)}
              className="w-full h-14 pl-12 pr-4 bg-bg-elevated rounded-2xl text-text-primary text-lg font-body placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-primary transition-all"
              autoFocus
              whileFocus={{ scale: 1.01 }}
            />
          </div>
        </div>

        {/* Current Location Quick Select */}
        <motion.button
          onClick={handleCurrentLocation}
          className="w-full mt-3 px-4 py-3 bg-bg-card/50 backdrop-blur-sm rounded-xl flex items-center gap-3 hover:bg-bg-elevated transition-all"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="w-10 h-10 rounded-full bg-accent-primary/20 flex items-center justify-center">
            <MapPin className="text-accent-primary" size={20} />
          </div>
          <div className="flex-1 text-left">
            <p className="font-body text-text-primary font-medium">Current Location</p>
            <p className="font-body text-text-secondary text-sm">Use my current position</p>
          </div>
        </motion.button>
      </motion.div>

      {/* Suggestions Container */}
      <div className="relative z-10 px-4 pb-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
        {/* Saved Places */}
        {!searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h3 className="font-header text-sm font-bold text-text-secondary uppercase tracking-wider mb-3">
              Saved Places
            </h3>
            <div className="space-y-2">
              {savedPlaces.map((place, index) => (
                <LocationCard
                  key={place.id}
                  location={place}
                  onSelect={handleDestinationSelect}
                  delay={0.4 + index * 0.05}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Recent Locations */}
        {!searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-6"
          >
            <h3 className="font-header text-sm font-bold text-text-secondary uppercase tracking-wider mb-3">
              Recent
            </h3>
            <div className="space-y-2">
              {recentLocations.map((place, index) => (
                <LocationCard
                  key={place.id}
                  location={place}
                  onSelect={handleDestinationSelect}
                  delay={0.6 + index * 0.05}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Search Suggestions */}
        <AnimatePresence>
          {showSuggestions && searchQuery && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6"
            >
              <h3 className="font-header text-sm font-bold text-text-secondary uppercase tracking-wider mb-3">
                Suggestions
              </h3>
              <div className="space-y-2">
                {filteredSuggestions.map((place, index) => (
                  <LocationCard
                    key={place.id}
                    location={place}
                    onSelect={handleDestinationSelect}
                    delay={index * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

const LocationCard = ({ location, onSelect, delay }) => {
  const Icon = location.icon || MapPin

  return (
    <motion.button
      onClick={() => onSelect(location)}
      className="w-full px-4 py-4 bg-bg-card/30 backdrop-blur-sm rounded-xl flex items-center gap-3 hover:bg-bg-elevated transition-all border border-transparent hover:border-accent-primary/20"
      whileHover={{ scale: 1.01, x: 5 }}
      whileTap={{ scale: 0.99 }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
    >
      <div className="w-10 h-10 rounded-full bg-bg-elevated flex items-center justify-center flex-shrink-0">
        <Icon className="text-accent-primary" size={18} />
      </div>
      <div className="flex-1 text-left min-w-0">
        <p className="font-body text-text-primary font-medium truncate">{location.name}</p>
        <p className="font-body text-text-secondary text-sm truncate">{location.address}</p>
      </div>
    </motion.button>
  )
}

export default Destination
