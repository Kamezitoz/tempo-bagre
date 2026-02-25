export default function DayForecast({ day, surf, fishing, rain, skate }) {
  return (
    <div className="forecast">
      <h3>{day}</h3>
      <p>🏄 Surf: {surf}</p>
      <p>🎣 Pesca: {fishing}</p>
      <p>🌧️ Chuva: {rain}</p>
      <p>🛹 Skate: {skate}</p>
    </div>
  )
}