import { useState, useEffect } from 'react'
import ZipForm from './components/ZipForm'
import DisplayWeather from './components/DisplayWeather'

export default function App() {
  const [zip, setZip] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [unit, setUnit] = useState('imperial')

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

  // Helper to fetch weather data
  const fetchWeather = async (zipCode) => {
    setLoading(true)
    setError(null)
    setWeather(null)
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?zip=${zipCode},us&units=${unit}&appid=${API_KEY}`
      )
      const data = await res.json()
      console.log('Weather Response:', data)

      if (res.ok && data.cod === 200) {
        setWeather(data)
      } else {
        setError(data.message || 'Failed to fetch weather')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Fetch weather when ZIP changes
  useEffect(() => {
    if (zip) fetchWeather(zip)
  }, [zip, unit])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
      <h1 className="text-3xl font-bold">🌤️ Weather App</h1>
      <ZipForm zip={zip} setZip={setZip} unit={unit} setUnit={setUnit} />

      {/* Debug display */}
      <p className="text-sm text-gray-500">Current ZIP: {zip || 'None'}</p>

      {loading && <p>Loading weather...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {weather && <DisplayWeather weather={weather} unit={unit} />}
    </div>
  )
}