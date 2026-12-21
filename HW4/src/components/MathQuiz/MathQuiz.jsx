import { useState } from 'react'
import Answer from '../Answer/Answer'
import './MathQuiz.css'

const getRandomNumber = () => Math.floor(Math.random() * 20) + 1

function MathQuiz() {
  const [a, setA] = useState(getRandomNumber)
  const [b, setB] = useState(getRandomNumber)
  const [points, setPoints] = useState(0)

  const updatePoints = (isCorrect) => {
    setPoints(isCorrect ? points + 1 : points - 1)
    setA(getRandomNumber())
    setB(getRandomNumber())
  }

  return (
    <div className="math-quiz">
      <p className="math-quiz__points">
        Счёт: <span className="math-quiz__value">{points}</span>
      </p>
      <p className="math-quiz__task">
        {a} + {b} = ?
      </p>
      <Answer a={a} b={b} updatePoints={updatePoints} />
    </div>
  )
}

export default MathQuiz
