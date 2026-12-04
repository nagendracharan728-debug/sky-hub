import { useEffect, useState } from 'react'

const codes = { 0: 'Clear sky ☀️', 1: 'Mainly clear 🌤', 2: 'Partly cloudy ⛅', 3: 'Overcast ☁️', 45: 'Fog 🌫', 48: 'Fog 🌫',
  51: 'Light drizzle 🌦', 53: 'Drizzle 🌦', 55: 'Heavy drizzle 🌧', 61: 'Light rain 🌧', 63: 'Rain 🌧', 65: 'Heavy rain 🌧',
  71: 'Snow 🌨', 73: 'Snow 🌨', 75: 'Heavy snow ❄️', 80: 'Showers 🌦', 81: 'Showers 🌧', 82: 'Violent showers ⛈', 95: 'Thunderstorm ⛈' }

export default function Weather() {
  const [city, setCity] = useState('Chennai')
  const [query, setQuery] = useState('Chennai')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true); setError('')
      try {
        const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1`).then(r => r.json())
        if (!geo.results) throw new Error('City not found')
        const { latitude, longitude, name, country } = geo.results[0]
        const w = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`).then(r => r.json())
        if (!cancelled) setData({ name, country, w })
      } catch (e) {
        if (!cancelled) { setError(e.message || 'Something went wrong'); setData(null) }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [query])

  const submit = e => { e.preventDefault(); if (city.trim()) setQuery(city.trim()) }

  return (
    <div className="page">
      <h2>Weather</h2>
      <form onSubmit={submit} className="row">
        <input value={city} onChange={e => setCity(e.target.value)} placeholder="Enter city name" aria-label="City" />
        <button className="btn">Search</button>
      </form>
      {loading && <p className="muted">Loading…</p>}
      {error && <p className="error">{error}</p>}
      {data && (
        <>
          <div className="card big fade-in">
            <h3>{data.name}, {data.country}</h3>
            <div className="temp">{Math.round(data.w.current.temperature_2m)}°C</div>
            <p>{codes[data.w.current.weather_code] || 'Unknown'}</p>
            <p className="muted">Humidity {data.w.current.relative_humidity_2m}% · Wind {data.w.current.wind_speed_10m} km/h</p>
          </div>
          <div className="grid five">
            {data.w.daily.time.map((d, i) => (
              <div key={d} className="card small fade-in">
                <strong>{new Date(d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' })}</strong>
                <p>{codes[data.w.daily.weather_code[i]]?.split(' ').pop() || '—'}</p>
                <p>{Math.round(data.w.daily.temperature_2m_max[i])}° / {Math.round(data.w.daily.temperature_2m_min[i])}°</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
