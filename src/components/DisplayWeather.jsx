export default function DisplayWeather({ weather, unit }) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`

  const bgColor = () => {
    const main = weather.weather[0].main.toLowerCase()
    if (main.includes('cloud')) return 'bg-gray-300'
    if (main.includes('rain')) return 'bg-blue-400'
    if (main.includes('clear')) return 'bg-yellow-300'
    if (main.includes('snow')) return 'bg-white'
    return 'bg-gray-100'
  }

  return (
    <div className={`border p-4 rounded shadow-md text-center ${bgColor()}`}>
      <h2 className="text-xl font-semibold">{weather.name}</h2>
      <img src={iconUrl} alt={weather.weather[0].description} className="mx-auto" />
      <p className="text-2xl">
        {Math.round(weather.main.temp)}°{unit === 'imperial' ? 'F' : 'C'}
      </p>
      <p className="capitalize">{weather.weather[0].description}</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Pressure: {weather.main.pressure} hPa</p>
      <p>Wind: {weather.wind.speed} {unit === 'imperial' ? 'mph' : 'm/s'}</p>
    </div>
  )
}