import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=4")
      .then(r => r.json())
      .then(setFeatured);
  }, []);

  return (
    <main>
      <section style={{ padding: 36, background: "linear-gradient(90deg,#7c3aed,#ec4899)", color: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h1>Welcome to ReactStore</h1>
          <Link to="/products" style={{ background: "white", padding: "8px 12px", borderRadius: 6 }}>Shop Products</Link>
        </div>
      </section>
      <section style={{ padding: "28px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2>Featured</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
            {featured.map(p => (
              <article key={p.id} style={{ border: "1px solid #ddd", padding: 12 }}>
                <Link to={`/products/${p.id}`}>
                  <img src={p.image} alt={p.title} style={{ height: 140, objectFit: "contain" }} />
                  <h3>{p.title}</h3>
                  <p>${p.price.toFixed(2)}</p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
