function ShoppingList({ items }) {
  if (items.length === 0) {
    return <p className="empty-message">Список покупок пуст</p>
  }

  return (
    <ul className="shopping-list">
      {items.map((item) => (
        <li key={item} className="shopping-item">
          {item}
        </li>
      ))}
    </ul>
  )
}

export default ShoppingList
