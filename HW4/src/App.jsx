import { useState } from 'react'
import CitySelector from './components/CitySelector/CitySelector'
import CityCard from './components/CityCard/CityCard'
import MathQuiz from './components/MathQuiz/MathQuiz'

function App() {
  const [selectedCity, setSelectedCity] = useState(null)

  return (
    <main className="app">
      <section className="app__section">
        <h1 className="app__title">City Cards</h1>
        <CitySelector onCityChange={setSelectedCity} />
        {selectedCity && <CityCard city={selectedCity} />}
      </section>
      <section className="app__section">
        <h1 className="app__title">Math Quiz</h1>
        <MathQuiz />
      </section>
    </main>
  )
}

export default App
