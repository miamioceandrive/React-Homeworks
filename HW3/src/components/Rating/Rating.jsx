import { useState } from 'react'
import './Rating.css'

const ratingList = [
  'https://www.clipartmax.com/png/small/67-676982_5-5-star-ratings-png.png',
  'https://www.clipartmax.com/png/small/67-676956_out-of-3-out-of-5-star-rating.png',
  'https://www.clipartmax.com/png/small/73-731815_stars-clipart-2-5-star-rating.png',
  'https://www.clipartmax.com/png/small/297-2970338_rating-2-out-of-5-gold-stars.png',
]

const ratingButtons = [
  { label: 'Отлично', value: 0 },
  { label: 'Хорошо', value: 1 },
  { label: 'Приемлемо', value: 2 },
  { label: 'Плохо', value: 3 },
]

function Rating() {
  const [ratingValue, setRatingValue] = useState(0)

  return (
    <div className="rating">
      <h2 className="rating__title">Оцените нас</h2>
      <img
        className="rating__image"
        src={ratingList[ratingValue]}
        alt={ratingButtons[ratingValue].label}
      />
      <div className="rating__buttons">
        {ratingButtons.map((button) => (
          <button
            key={button.value}
            className={
              button.value === ratingValue
                ? 'rating__button rating__button--active'
                : 'rating__button'
            }
            onClick={() => setRatingValue(button.value)}
          >
            {button.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Rating
