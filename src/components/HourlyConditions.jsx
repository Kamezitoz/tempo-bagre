import { useEffect, useState } from "react"
import { getWeather } from "../services/weatherService"

export default function HourlyConditions() {
  const [data, setData] = useState(null)

  useEffect(() => {
    getWeather().then(setData)
  }, [])

  if (!data) return <p>Carregando horários...</p>

  const hours = data.hourly.time.slice(0, 12)

  return (
    <div className="card">
      <h2>Próximas Horas</h2>

      {hours.map((hour, i) => {
        const rain = data.hourly.precipitation_probability[i]
        const wind = data.hourly.windspeed_10m[i]
        const pressure = data.hourly.pressure_msl[i]

        const rainText =
          rain > 60 ? "🌧️ Chuva" :
          rain > 30 ? "☁️ Possível" :
          "☀️ Seco"

        const fishing =
          wind < 15 && pressure > 1010
            ? "🎣 Bom"
            : "🎣 Fraco"

        return (
          <div key={i} className="forecast">
            <strong>{hour.slice(11, 16)}</strong>
            <span>{rainText}</span>
            <span>💨 {wind} km/h</span>
            <span>{fishing}</span>
          </div>
        )
      })}
    </div>
  )
}