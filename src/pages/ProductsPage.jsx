import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(r => r.json())
      .then(setProducts);
  }, []);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 20 }}>
      <h2>All Products</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
        {products.map(p => (
          <article key={p.id} style={{ border: "1px solid #ddd", padding: 12 }}>
            <Link to={`/products/${p.id}`}>
              <img src={p.image} alt={p.title} style={{ height: 160, objectFit: "contain" }} />
              <h3>{p.title}</h3>
              <p>${p.price.toFixed(2)}</p>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
