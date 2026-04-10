export default function DisplayWeather({ weather, unit }) {
  const icon = weather.weather[0].icon
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`

  return (
    <div className="border p-4 rounded shadow-md text-center">
      <h2 className="text-xl font-semibold">{weather.name}</h2>

      {/* 🌤️ Weather Icon */}
      <img src={iconUrl} alt="weather icon" className="mx-auto" />

      <p className="text-2xl">
        {Math.round(weather.main.temp)}°{unit === 'imperial' ? 'F' : 'C'}
      </p>

      <p className="capitalize">{weather.weather[0].description}</p>

      {/* 🌬️ Extra Data */}
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Pressure: {weather.main.pressure} hPa</p>
      <p>Wind: {weather.wind.speed} {unit === 'imperial' ? 'mph' : 'm/s'}</p>
    </div>
  )
}