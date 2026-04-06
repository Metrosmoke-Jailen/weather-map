import { useState, useEffect } from 'react'
import ZipForm from './components/ZipForm'
import DisplayWeather from './components/DisplayWeather'
import './App.css'

export default function App() {
  const [zip, setZip] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [unit, setUnit] = useState('imperial')

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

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

  useEffect(() => {
    if (zip) fetchWeather(zip)
  }, [zip, unit])

  // =====================
  // Conditional Rendering
  // =====================
  let content
  if (!zip) {
    content = <p className="text-gray-500">No data yet. Enter a ZIP code above.</p>
  } else if (loading) {
    content = <p>Loading weather...</p>
  } else if (error) {
    content = <p className="text-red-500">Error: {error}</p>
  } else if (weather) {
    content = <DisplayWeather weather={weather} unit={unit} />
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
      <h1 className="text-3xl font-bold">🌤️ Weather App</h1>
      <ZipForm zip={zip} setZip={setZip} unit={unit} setUnit={setUnit} />
      <p className="text-sm text-gray-500">Current ZIP: {zip || 'None'}</p>
      {content}
    </div>
  )
}
