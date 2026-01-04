function Cart({ cart, removeFromCart, updateQty }) {
  if (!cart.length) {
    return <p className="cart">Cart is empty 🛒</p>;
  }

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce(
    (s, i) => s + i.qty * i.price,
    0
  );

  return (
    <div className="cart">
      <h3>Cart</h3>

      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.title}</span>
          <input
            type="number"
            value={item.qty}
            onChange={e =>
              updateQty(item.id, Number(e.target.value), item.stock)
            }
          />
          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h4>Total Items: {totalItems}</h4>
      <h4>Total Price: ₹{totalPrice}</h4>
    </div>
  );
}

export default Cart;
