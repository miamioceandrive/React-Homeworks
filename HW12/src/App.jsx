import React, { useState } from 'react'
import ValueDisplay from './ValueDisplay'
import './App.css'

function App() {
  const [value, setValue] = useState('')

  return (
    <main className="app">
      <div className="card">
        <h1 className="card__title">Current and Previous Value</h1>
        <input
          className="card__input"
          type="text"
          placeholder="Введите текст"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <ValueDisplay value={value} />
      </div>
    </main>
  )
}

export default App
