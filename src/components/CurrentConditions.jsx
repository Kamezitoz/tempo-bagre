import { useEffect, useState } from "react"

function CurrentConditions() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=-24.18&longitude=-46.79&current=temperature_2m,wind_speed_10m"
        )
        const data = await res.json()

        setWeather(data.current)
      } catch (error) {
        console.log("Erro ao buscar clima:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [])

  if (loading) return <div className="card">Carregando clima...</div>

  if (!weather) return <div className="card">Erro ao carregar dados</div>

  return (
    <div className="card">
      <h2>Condições Agora</h2>
      <p>🌡 Temperatura: {weather.temperature_2m}°C</p>
      <p>💨 Vento: {weather.wind_speed_10m} km/h</p>
    </div>
  )
}

export default CurrentConditions