import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Navigation, Info, Lightbulb, Users, Shield, Clock, ArrowRight } from 'lucide-react'

const routes = [
  {
    id: 'A',
    name: 'Balanced Route',
    type: 'balanced',
    distance: '2.4 mi',
    duration: '12 min',
    safetyScore: 8.5,
    lighting: 85,
    population: 75,
    crime: 88,
    color: 'accent-primary',
    colorValue: '#ff9f43',
    description: 'Good balance of speed and safety'
  },
  {
    id: 'B',
    name: 'Safest Route',
    type: 'safest',
    distance: '2.8 mi',
    duration: '14 min',
    safetyScore: 9.2,
    lighting: 92,
    population: 85,
    crime: 95,
    color: 'accent-safe',
    colorValue: '#26de81',
    description: 'Maximum safety, well-lit streets'
  },
  {
    id: 'C',
    name: 'Fastest Route',
    type: 'fastest',
    distance: '2.1 mi',
    duration: '10 min',
    safetyScore: 7.8,
    lighting: 70,
    population: 65,
    crime: 80,
    color: 'accent-caution',
    colorValue: '#feca57',
    description: 'Quickest path available'
  },
]

const RouteSelection = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const destination = location.state?.destination || { name: 'Selected Location' }

  const [selectedRoute, setSelectedRoute] = useState(routes[1]) // Default to safest
  const [showLegend, setShowLegend] = useState(false)

  const handleSelectRoute = (route) => {
    setSelectedRoute(route)
  }

  const handleConfirm = () => {
    navigate('/scan', { state: { route: selectedRoute, destination } })
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col">
      {/* Background */}
      <div className="absolute inset-0 gradient-night" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Top Bar */}
      <motion.div
        className="relative z-20 px-4 pt-6 pb-4 bg-bg-card/80 backdrop-blur-md border-b border-text-tertiary/10"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/destination')}
            className="w-10 h-10 rounded-full bg-bg-elevated flex items-center justify-center"
          >
            <X size={20} className="text-text-secondary" />
          </button>

          <div className="flex-1 px-4">
            <h1 className="font-header text-lg font-bold text-text-primary">
              Choose Your Route
            </h1>
            <p className="text-text-secondary text-sm font-body">
              To {destination.name}
            </p>
          </div>

          <button
            onClick={() => setShowLegend(!showLegend)}
            className="w-10 h-10 rounded-full bg-bg-elevated flex items-center justify-center"
          >
            <Info size={20} className="text-accent-primary" />
          </button>
        </div>
      </motion.div>

      {/* Safety Legend Modal */}
      <AnimatePresence>
        {showLegend && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm z-30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLegend(false)}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-bg-card rounded-2xl p-6 z-40 border border-accent-primary/20"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <h3 className="font-header text-xl font-bold text-text-primary mb-4">
                Safety Metrics
              </h3>
              <div className="space-y-4">
                <LegendItem
                  icon={Lightbulb}
                  title="Lighting"
                  description="Street and ambient lighting coverage along the route"
                />
                <LegendItem
                  icon={Users}
                  title="Population"
                  description="Pedestrian activity and populated areas nearby"
                />
                <LegendItem
                  icon={Shield}
                  title="Crime Rate"
                  description="Safety statistics based on local crime data"
                />
              </div>
              <button
                onClick={() => setShowLegend(false)}
                className="w-full mt-6 bg-accent-primary text-bg-base py-3 rounded-lg font-body font-medium"
              >
                Got it
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Map View - Top 40% */}
      <div className="relative h-[40vh] bg-bg-elevated">
        <div className="absolute inset-0 overflow-hidden">
          {/* Simulated map */}
          <div className="absolute inset-0 bg-gradient-to-br from-bg-elevated to-bg-base">
            <svg className="absolute inset-0 w-full h-full opacity-10">
              <defs>
                <pattern id="route-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-text-tertiary" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#route-grid)" />
            </svg>

            {/* Origin marker */}
            <div className="absolute bottom-[20%] left-[20%]">
              <div className="w-3 h-3 rounded-full bg-accent-primary border-2 border-white" />
            </div>

            {/* Destination marker */}
            <div className="absolute top-[20%] right-[20%]">
              <div className="w-3 h-3 rounded-full bg-accent-safe border-2 border-white" />
            </div>

            {/* Route paths - simplified visualization */}
            {routes.map((route, index) => (
              <svg
                key={route.id}
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ opacity: selectedRoute.id === route.id ? 1 : 0.3 }}
              >
                <motion.path
                  d={getRoutePath(index)}
                  fill="none"
                  stroke={route.colorValue}
                  strokeWidth={selectedRoute.id === route.id ? "3" : "2"}
                  strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 0.5 + index * 0.2 }}
                />
              </svg>
            ))}
          </div>

          {/* Route labels on map */}
          {routes.map((route, index) => (
            <motion.div
              key={route.id}
              className={`absolute ${getRouteLabelPosition(index)}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <div
                className={`px-2 py-1 rounded-full text-xs font-bold ${
                  selectedRoute.id === route.id
                    ? 'bg-' + route.color + ' text-bg-base'
                    : 'bg-bg-card/80 text-text-secondary'
                }`}
                style={
                  selectedRoute.id === route.id
                    ? { backgroundColor: route.colorValue }
                    : {}
                }
              >
                Route {route.id}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Route Cards - Bottom 60%, scrollable */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 pb-24">
        {routes.map((route, index) => (
          <RouteCard
            key={route.id}
            route={route}
            isSelected={selectedRoute.id === route.id}
            onSelect={() => handleSelectRoute(route)}
            delay={0.3 + index * 0.1}
          />
        ))}
      </div>

      {/* Confirm Button - Fixed at bottom */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-bg-base via-bg-base to-transparent"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <button
          onClick={handleConfirm}
          className="w-full bg-accent-primary text-bg-base py-4 rounded-2xl font-header text-lg font-bold hover:shadow-lg hover:shadow-accent-primary/30 transition-all flex items-center justify-center gap-2"
        >
          Continue with {selectedRoute.name}
          <ArrowRight size={20} />
        </button>
      </motion.div>
    </div>
  )
}

const RouteCard = ({ route, isSelected, onSelect, delay }) => {
  const getSafetyColor = (score) => {
    if (score >= 9) return 'text-safety-excellent'
    if (score >= 8) return 'text-safety-good'
    if (score >= 7) return 'text-safety-moderate'
    return 'text-safety-poor'
  }

  return (
    <motion.div
      onClick={onSelect}
      className={`rounded-2xl p-5 cursor-pointer transition-all ${
        isSelected
          ? 'bg-bg-card border-2 scale-[1.02] shadow-lg'
          : 'bg-bg-card/50 border-2 border-transparent hover:border-text-tertiary/20'
      }`}
      style={isSelected ? { borderColor: route.colorValue } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: isSelected ? 1.02 : 1.01 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-bg-base"
              style={{ backgroundColor: route.colorValue }}
            >
              {route.id}
            </div>
            <h3 className="font-header text-xl font-bold text-text-primary">
              {route.name}
            </h3>
          </div>
          <p className="text-text-secondary text-sm font-body ml-10">
            {route.description}
          </p>
        </div>

        {isSelected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-6 h-6 rounded-full bg-accent-safe flex items-center justify-center"
          >
            <span className="text-white text-xs">✓</span>
          </motion.div>
        )}
      </div>

      {/* Main metrics */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Navigation size={16} className="text-text-tertiary" />
          <span className="font-mono text-lg font-medium text-text-primary">
            {route.distance}
          </span>
        </div>
        <div className="text-text-tertiary">•</div>
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-text-tertiary" />
          <span className="font-mono text-lg font-medium text-text-primary">
            {route.duration}
          </span>
        </div>
      </div>

      {/* Safety Score */}
      <div className="mb-4 p-3 bg-bg-elevated/50 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="font-body text-text-secondary text-sm">
            Overall Safety Score
          </span>
          <div className="flex items-center gap-2">
            <span className={`font-mono text-2xl font-bold ${getSafetyColor(route.safetyScore)}`}>
              {route.safetyScore}
            </span>
            <span className="text-text-tertiary text-sm">/10</span>
          </div>
        </div>
      </div>

      {/* Safety Breakdown */}
      <div className="space-y-3">
        <SafetyMetric
          icon={Lightbulb}
          label="Lighting"
          value={route.lighting}
          color={route.lighting > 85 ? '#26de81' : route.lighting > 70 ? '#ffd93d' : '#ff9f43'}
        />
        <SafetyMetric
          icon={Users}
          label="Population"
          value={route.population}
          color={route.population > 80 ? '#26de81' : route.population > 65 ? '#ffd93d' : '#ff9f43'}
        />
        <SafetyMetric
          icon={Shield}
          label="Low Crime"
          value={route.crime}
          color={route.crime > 90 ? '#26de81' : route.crime > 75 ? '#ffd93d' : '#ff9f43'}
        />
      </div>
    </motion.div>
  )
}

const SafetyMetric = ({ icon: Icon, label, value, color }) => {
  return (
    <div className="flex items-center gap-3">
      <Icon size={16} className="text-text-tertiary" />
      <span className="font-body text-sm text-text-secondary w-20">
        {label}
      </span>
      <div className="flex-1 h-2 bg-bg-elevated rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      <span className="font-mono text-sm text-text-primary w-10 text-right">
        {value}%
      </span>
    </div>
  )
}

const LegendItem = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex gap-3">
      <div className="w-10 h-10 rounded-full bg-accent-primary/20 flex items-center justify-center flex-shrink-0">
        <Icon className="text-accent-primary" size={18} />
      </div>
      <div>
        <h4 className="font-header text-base font-bold text-text-primary mb-1">
          {title}
        </h4>
        <p className="font-body text-sm text-text-secondary">
          {description}
        </p>
      </div>
    </div>
  )
}

// Helper function to generate SVG paths for routes
const getRoutePath = (index) => {
  const paths = [
    'M 20% 80% Q 40% 50%, 80% 20%',  // Balanced - gentle curve
    'M 20% 80% Q 50% 60%, 80% 20%',  // Safest - wider arc
    'M 20% 80% Q 30% 40%, 80% 20%',  // Fastest - sharper path
  ]
  return paths[index]
}

const getRouteLabelPosition = (index) => {
  const positions = [
    'top-1/2 left-1/2 -translate-x-1/2',
    'top-1/3 left-1/2 -translate-x-1/2',
    'top-2/3 left-1/3',
  ]
  return positions[index]
}

export default RouteSelection
