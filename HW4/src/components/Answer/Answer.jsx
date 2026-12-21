import { useState } from 'react'
import './Answer.css'

function Answer({ a, b, updatePoints }) {
  const [answer, setAnswer] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (answer.trim() === '') {
      return
    }

    updatePoints(Number(answer) === a + b)
    setAnswer('')
  }

  return (
    <form className="answer" onSubmit={handleSubmit}>
      <input
        className="answer__input"
        type="number"
        placeholder="Ваш ответ"
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
      />
      <button className="answer__button" type="submit">
        Проверить
      </button>
    </form>
  )
}

export default Answer
