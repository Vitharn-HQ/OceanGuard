import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Waves, Droplets, Fish, AlertTriangle, Shield, Thermometer, Wind } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'
import axios from 'axios'

const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8017').replace(/\/$/, '')

function App() {
  const [apiError, setApiError] = useState(false)
  const [sensors, setSensors] = useState(null)
  const [alerts, setAlerts] = useState([])
  const [marineLife, setMarineLife] = useState([])

  useEffect(() => {
    fetchSensors()
    fetchAlerts()
    fetchMarineLife()
  }, [])

  const fetchSensors = async () => {
    try {
      const response = await axios.get(`${API_URL}/sensors`)
      setSensors(response.data)
    } catch (error) {
      setApiError(true)
      console.error('Failed to fetch sensors:', error)
    }
  }

  const fetchAlerts = async () => {
    try {
      const response = await axios.get(`${API_URL}/alerts`)
      setAlerts(response.data)
    } catch (error) {
      setApiError(true)
      console.error('Failed to fetch alerts:', error)
    }
  }

  const fetchMarineLife = async () => {
    try {
      const response = await axios.get(`${API_URL}/marine-life`)
      setMarineLife(response.data)
    } catch (error) {
      setApiError(true)
      console.error('Failed to fetch marine life:', error)
    }
  }

  const pollutionData = [
    { month: 'Jan', level: 45, plastic: 30 },
    { month: 'Feb', level: 42, plastic: 28 },
    { month: 'Mar', level: 48, plastic: 32 },
    { month: 'Apr', level: 52, plastic: 35 },
    { month: 'May', level: 55, plastic: 38 },
    { month: 'Jun', level: 50, plastic: 33 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      <div className="demo-notice" role="status" aria-live="polite"><strong>Local demo · synthetic data.</strong> Illustrative marine sensor and species data; no live environmental sensing or emergency response.</div>
      {apiError && <div className="demo-notice" role="alert">Local API unavailable or request failed. Start the documented backend and retry. <button type="button" onClick={() => window.location.reload()}>Retry</button></div>}
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-cyan-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Waves className="w-8 h-8 text-cyan-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              OceanGuard
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Droplets className="w-4 h-4 text-cyan-400" />
            <span>Marine Monitoring</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Sensor Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Thermometer className="w-5 h-5 text-cyan-400" />
              <span className="text-gray-400 text-sm">Temperature</span>
            </div>
            <p className="text-3xl font-bold text-cyan-400">{sensors?.temperature || 0}°C</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Droplets className="w-5 h-5 text-blue-400" />
              <span className="text-gray-400 text-sm">pH Level</span>
            </div>
            <p className="text-3xl font-bold text-blue-400">{sensors?.ph || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-teal-500/10 to-teal-500/5 border border-teal-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Wind className="w-5 h-5 text-teal-400" />
              <span className="text-gray-400 text-sm">Oxygen</span>
            </div>
            <p className="text-3xl font-bold text-teal-400">{sensors?.oxygen || 0} mg/L</p>
          </div>
          <div className="bg-gradient-to-br from-sky-500/10 to-sky-500/5 border border-sky-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-5 h-5 text-sky-400" />
              <span className="text-gray-400 text-sm">Pollution Index</span>
            </div>
            <p className="text-3xl font-bold text-sky-400">{sensors?.pollution || 0}</p>
          </div>
        </motion.div>

        {/* Marine Life */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-cyan-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-cyan-400">Marine Life Tracking</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marineLife.map((species) => (
              <motion.div
                key={species.id}
                whileHover={{ scale: 1.02 }}
                className="bg-[#0a0a0f]/50 border border-cyan-500/20 rounded-xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Fish className="w-5 h-5 text-cyan-400" />
                  <span className="font-semibold">{species.name}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Population</span>
                    <span>{species.population}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Health</span>
                    <span className={species.health > 70 ? 'text-green-400' : 'text-yellow-400'}>{species.health}%</span>
                  </div>
                  <div className="bg-gray-800 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${species.health > 70 ? 'bg-green-500' : 'bg-yellow-500'}`}
                      style={{ width: `${species.health}%` }}
                    ></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pollution Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-cyan-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-cyan-400">Pollution Levels</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={pollutionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="month" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #06b6d4' }} />
              <Area type="monotone" dataKey="level" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.3} name="Pollution Level" />
              <Area type="monotone" dataKey="plastic" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} name="Plastic Waste" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-cyan-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-cyan-400">Environmental Alerts</h2>
          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <div key={index} className="flex items-center gap-4 bg-[#0a0a0f]/50 rounded-lg p-4">
                <AlertTriangle className={`w-5 h-5 ${alert.severity === 'high' ? 'text-red-400' : 'text-yellow-400'}`} />
                <div className="flex-1">
                  <p className="font-semibold">{alert.title}</p>
                  <p className="text-sm text-gray-400">{alert.description}</p>
                </div>
                <span className="text-sm text-gray-400">{alert.location}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App
