import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import SignIn from './pages/SignIn'
import Home from './pages/Home'
import Destination from './pages/Destination'
import RouteSelection from './pages/RouteSelection'
import QRScanner from './pages/QRScanner'
import ActiveRide from './pages/ActiveRide'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/signin" replace />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/home" element={<Home />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/routes" element={<RouteSelection />} />
        <Route path="/scan" element={<QRScanner />} />
        <Route path="/ride" element={<ActiveRide />} />
      </Routes>
    </Router>
  )
}

export default App
