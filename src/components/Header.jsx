import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cart } = useCart();
  return (
    <header style={{ borderBottom: "1px solid #e5e7eb", padding: 12, background: "#fafafa" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between" }}>
        <Link to="/" style={{textDecoration:"none", fontWeight: 700, fontSize: 20 }}>Walk me Out</Link>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart ({cart.length})</Link>
          <Link to="/login">Login</Link>
        </nav>
      </div>
    </header>
  );
}
