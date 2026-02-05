import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import PassengerDashboard from './pages/PassengerDashboard'
import DriverDashboard from './pages/DriverDashboard'
import Earnings from './pages/Earnings'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />
      <main className="p-4 max-w-5xl mx-auto">
        <Routes>
          <Route path="/" element={<Landing/>} />
          <Route path="/passenger" element={<PassengerDashboard/>} />
          <Route path="/driver" element={<DriverDashboard/>} />
          <Route path="/earnings" element={<Earnings/>} />
        </Routes>
      </main>
    </div>
  )
}
