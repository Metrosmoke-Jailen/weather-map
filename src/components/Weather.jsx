import { useEffect, useState } from 'react'

export default function Weather({ zip, unit }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true)
      setError('')

      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?zip=${zip},us&units=${unit}&appid=${API_KEY}`
        )

        if (!res.ok) throw new Error('Failed to fetch weather')

        const json = await res.json()
        setData(json)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [zip, unit])

  if (loading) return <p>Loading weather...</p>
  if (error) return <p className="text-red-500">{error}</p>
  if (!data) return null

  return (
    <div className="border p-4 rounded shadow-md text-center">
      <h2 className="text-xl font-semibold">{data.name}</h2>
      <p className="text-2xl">
        {Math.round(data.main.temp)}°{unit === 'imperial' ? 'F' : 'C'}
      </p>
      <p className="capitalize">{data.weather[0].description}</p>
    </div>
  )
}