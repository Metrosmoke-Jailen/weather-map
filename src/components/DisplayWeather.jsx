export default function DisplayWeather({ weather, unit }) {
  return (
    <div className="border p-4 rounded shadow-md text-center">
      <h2 className="text-xl font-semibold">{weather.name}</h2>
      <p className="text-2xl">
        {Math.round(weather.main.temp)}°{unit === 'imperial' ? 'F' : 'C'}
      </p>
      <p className="capitalize">{weather.weather[0].description}</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Wind: {weather.wind.speed} {unit === 'imperial' ? 'mph' : 'm/s'}</p>
    </div>
  )
}
