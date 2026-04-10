import { useState, useEffect } from 'react'
import ZipForm from './components/ZipForm'
import DisplayWeather from './components/DisplayWeather'
import './App.css'

export default function App() {
  const [zip, setZip] = useState('')
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [unit, setUnit] = useState('imperial')

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

  // 🌦️ Fetch current weather
  const fetchWeather = async (zipCode) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?zip=${zipCode},us&units=${unit}&appid=${API_KEY}`
      )
      const data = await res.json()

      if (res.ok && data.cod === 200) {
        setWeather(data)
      } else {
        throw new Error(data.message)
      }
    } catch (err) {
      setError(err.message)
    }
  }

  // 📅 Fetch forecast
  const fetchForecast = async (zipCode) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?zip=${zipCode},us&units=${unit}&appid=${API_KEY}`
      )
      const data = await res.json()

      if (res.ok && data.cod === '200') {
        setForecast(data)
      } else {
        throw new Error(data.message)
      }
    } catch (err) {
      setError(err.message)
    }
  }

  // 🌍 Fetch by geolocation
  const fetchByLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported')
      return
    }

    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords

      setLoading(true)
      setError(null)

      try {
        const [weatherRes, forecastRes] = await Promise.all([
          fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=${unit}&appid=${API_KEY}`
          ),
          fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=${unit}&appid=${API_KEY}`
          )
        ])

        const weatherData = await weatherRes.json()
        const forecastData = await forecastRes.json()

        if (weatherData.cod === 200) {
          setWeather(weatherData)
          setZip('📍 Current Location')
        } else {
          throw new Error(weatherData.message)
        }

        if (forecastData.cod === '200') {
          setForecast(forecastData)
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    })
  }

  // 🔄 Fetch both when ZIP or unit changes
  useEffect(() => {
    if (!zip || zip === '📍 Current Location') return

    setLoading(true)
    setError(null)

    Promise.all([fetchWeather(zip), fetchForecast(zip)])
      .finally(() => setLoading(false))
  }, [zip, unit])

  // 🎨 Theme based on weather
  const getWeatherTheme = () => {
    if (!weather) return 'bg-default'

    const main = weather.weather[0].main.toLowerCase()

    if (main.includes('cloud')) return 'bg-clouds'
    if (main.includes('rain')) return 'bg-rain'
    if (main.includes('clear')) return 'bg-clear'
    if (main.includes('snow')) return 'bg-snow'

    return 'bg-default'
  }

  // 🎭 UI States
  let content

  if (!zip) {
    content = <p className="empty-text">Enter a ZIP code to begin</p>
  } else if (loading) {
    content = <p className="loading-text">Loading weather...</p>
  } else if (error) {
    content = <p className="error-text">Error: {error}</p>
  } else {
    content = (
      <>
        {weather && (
          <div className="card">
            <DisplayWeather weather={weather} unit={unit} />
          </div>
        )}

        {forecast && (
          <div className="card">
            <h3 className="forecast-title">📅 5-Day Forecast</h3>

            <div className="forecast-container">
              {forecast.list.slice(0, 8).map((item, i) => (
                <div key={i} className="forecast-item">
                  <p className="forecast-time">
                    {new Date(item.dt * 1000).getHours()}:00
                  </p>
                  <p className="forecast-temp">
                    {Math.round(item.main.temp)}°
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </>
    )
  }

  return (
    <div className={`app-container min-h-screen flex flex-col items-center justify-center gap-6 p-4 ${getWeatherTheme()}`}>
      <h1>🌤️ Weather App</h1>

      <ZipForm
        zip={zip}
        setZip={setZip}
        unit={unit}
        setUnit={setUnit}
        fetchByLocation={fetchByLocation}
      />

      {content}
    </div>
  )
}