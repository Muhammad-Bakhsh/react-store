import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(r => r.json())
      .then(setProduct);
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 20 }}>
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} style={{ height: 300 }} />
      <p>{product.description}</p>
      <p>${product.price.toFixed(2)}</p>
      <input type="number" value={qty} min="1" onChange={e => setQty(+e.target.value)} />
      <button onClick={() => addToCart(product, qty)}>Add to Cart</button>
      <br />
      <Link to="/products">Back to Products</Link>
    </div>
  );
}
