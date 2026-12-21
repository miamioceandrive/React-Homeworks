import './CityCard.css'

function CityCard({ city }) {
  return (
    <div className="city-card">
      <img className="city-card__image" src={city.imageUrl} alt={city.name} />
      <div className="city-card__content">
        <h2 className="city-card__title">{city.name}</h2>
        <p className="city-card__description">{city.description}</p>
        <h3 className="city-card__subtitle">Интересные факты</h3>
        <ul className="city-card__facts">
          {city.facts.map((fact) => (
            <li key={fact} className="city-card__fact">
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default CityCard
