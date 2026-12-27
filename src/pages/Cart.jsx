import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

export default function Cart() {
  const { items, total, changeQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="status">
        <h1>Your cart is empty</h1>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <>
      <h1>Your cart</h1>
      {items.map((item) => (
        <div className="row" key={item.id}>
          <img src={item.image} alt="" />
          <div className="info">
            <Link to={`/product/${item.id}`}>{item.title}</Link>
            <p>${item.price.toFixed(2)} each</p>
          </div>
          <div className="qty">
            <button aria-label="Decrease quantity" disabled={item.quantity === 1}
              onClick={() => changeQuantity(item.id, -1)}>−</button>
            <span>{item.quantity}</span>
            <button aria-label="Increase quantity" onClick={() => changeQuantity(item.id, 1)}>+</button>
          </div>
          <strong>${(item.price * item.quantity).toFixed(2)}</strong>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      <h2 className="total">Grand total: ${total.toFixed(2)}</h2>
    </>
  );
}
