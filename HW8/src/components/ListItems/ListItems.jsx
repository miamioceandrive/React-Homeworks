import { useState, useEffect } from 'react'
import './ListItems.css'

function ListItems() {
  const [items, setItems] = useState([])
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    console.log('Компонент ListItems обновлен')
  }, [])

  const addItem = () => {
    if (inputValue.trim() === '') {
      return
    }

    setItems([...items, { id: Date.now(), text: inputValue.trim() }])
    setInputValue('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    addItem()
  }

  return (
    <div className="list-items">
      <h1 className="list-items__title">Мой список</h1>
      <form className="list-items__form" onSubmit={handleSubmit}>
        <input
          className="list-items__input"
          type="text"
          placeholder="Новый элемент"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
        />
        <button className="list-items__button" type="submit">
          Добавить
        </button>
      </form>
      {items.length > 0 ? (
        <ul className="list-items__list">
          {items.map((item) => (
            <li key={item.id} className="list-items__item">
              {item.text}
            </li>
          ))}
        </ul>
      ) : (
        <p className="list-items__empty">Список пока пуст</p>
      )}
    </div>
  )
}

export default ListItems
