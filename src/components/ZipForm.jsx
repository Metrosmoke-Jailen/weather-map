import { useState } from 'react'

export default function ZipForm({ zip, setZip, unit, setUnit }) {
  const [input, setInput] = useState(zip)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // ✅ Validation (5 digit ZIP)
    if (!/^\d{5}$/.test(input)) {
      setError('ZIP code must be exactly 5 digits')
      return
    }

    setError('')
    setZip(input)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 items-center">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter ZIP code"
        className="border px-3 py-2 rounded"
      />

      {/* Unit Toggle */}
      <select
        value={unit}
        onChange={(e) => setUnit(e.target.value)}
        className="border px-2 py-1 rounded"
      >
        <option value="imperial">Imperial (°F)</option>
        <option value="metric">Metric (°C)</option>
      </select>

      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Get Weather
      </button>

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </form>
  )
}
