function OrderStatus({ orderId, status }) {
  return (
    <p className="order-status">
      Заказ #{orderId}: {status}
    </p>
  )
}

export default OrderStatus
