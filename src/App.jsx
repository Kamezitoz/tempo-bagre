import Header from "./components/Header"
import CurrentConditions from "./components/CurrentConditions"
import Card from "./components/Card"
import DayForecast from "./components/DayForecast"
import "./App.css"

function App() {
  return (
    <div className="container">
      <Header />

      <CurrentConditions />

      <Card title="Previsão da Semana">
        <DayForecast
          day="Segunda"
          surf="Bom"
          fishing="Ótimo"
          rain="Sem chuva"
          skate="Perfeito"
        />

        <DayForecast
          day="Terça"
          surf="Regular"
          fishing="Bom"
          rain="Chuva à tarde"
          skate="Ok"
        />

        <DayForecast
          day="Quarta"
          surf="Bom"
          fishing="Ótimo"
          rain="Sem chuva"
          skate="Perfeito"
        />
      </Card>
    </div>
  )
}

export default App