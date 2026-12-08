import Greeting from './components/Greeting.jsx'
import ShoppingList from './components/ShoppingList.jsx'
import OrderStatus from './components/OrderStatus.jsx'
import './App.css'

function App() {
  const products = ['Молоко', 'Хлеб', 'Яйца', 'Сыр', 'Яблоки']
  const emptyProducts = []

  const orders = [
    { orderId: 123, status: 'в пути' },
    { orderId: 124, status: 'обработан' },
    { orderId: 125, status: 'доставлен' },
  ]

  return (
    <main className="app">
      <section className="app-section">
        <h2 className="section-title">Задание 1</h2>
        <Greeting name="Анна" />
      </section>

      <section className="app-section">
        <h2 className="section-title">Задание 2</h2>
        <h3 className="list-title">Список с товарами</h3>
        <ShoppingList items={products} />
        <h3 className="list-title">Пустой список</h3>
        <ShoppingList items={emptyProducts} />
      </section>

      <section className="app-section">
        <h2 className="section-title">Задание 3</h2>
        {orders.map((order) => (
          <OrderStatus
            key={order.orderId}
            orderId={order.orderId}
            status={order.status}
          />
        ))}
      </section>
    </main>
  )
}

export default App
