import { useState } from 'react'
import Weather from './components/Weather'
import ZipForm from './components/ZipForm'

export default function App() {
  const [zip, setZip] = useState('')
  const [unit, setUnit] = useState('imperial') // default Fahrenheit

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
      <h1 className="text-3xl font-bold">🌤️ Weather App</h1>

      <ZipForm zip={zip} setZip={setZip} unit={unit} setUnit={setUnit} />

      {/* Debug display */}
      <p className="text-sm text-gray-500">Current ZIP: {zip || 'None'}</p>

      {zip && <Weather zip={zip} unit={unit} />}
    </div>
  )
}