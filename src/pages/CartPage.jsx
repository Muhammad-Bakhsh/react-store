import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, getTotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return <p style={{ padding: 20 }}>Cart is empty. <Link to="/products">Shop now</Link></p>;
  }

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 20 }}>
      <h2>Your Cart</h2>
      {cart.map(item => (
        <div key={item.id} style={{ display: "flex", gap: 12, border: "1px solid #ddd", padding: 12 }}>
          <img src={item.image} alt={item.title} style={{ height: 80 }} />
          <div style={{ flex: 1 }}>
            <h3>{item.title}</h3>
            <p>${item.price} each</p>
            <input
              type="number"
              value={item.quantity}
              min="1"
              onChange={e => updateQuantity(item.id, +e.target.value)}
            />
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
          <p>${(item.price * item.quantity).toFixed(2)}</p>
        </div>
      ))}
      <h3>Total: ${getTotal().toFixed(2)}</h3>
      <button onClick={() => { alert("Checkout complete!"); clearCart(); navigate("/"); }}>Checkout</button>
    </div>
  );
}
