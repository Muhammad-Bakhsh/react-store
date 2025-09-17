import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImg from '../assets/hero.jpg';

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=4")
      .then(r => r.json())
      .then(setFeatured);
  }, []);

  return (
    <main>
      {/* Hero Section with Background Image */}
      <section
  style={{
    padding: 36,
    color: "white",
    backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${heroImg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: 500,
    display: "flex",             // 🔹 make section a flex container
    alignItems: "center",        // 🔹 vertical position (center, flex-start, flex-end)
    justifyContent: "center",    // 🔹 horizontal position (center, flex-start, flex-end)
    textAlign: "center",
  }}
>
  <div style={{ maxWidth: 800 }}>
    <h1 style={{ fontSize: "2.5rem", marginBottom: 16 }}>
      Welcome to Walk me Out
    </h1>
    <Link
      to="/products"
      style={{
        background: "white",
        color: "#111",
        padding: "10px 18px",
        borderRadius: 6,
        textDecoration: "none",
        fontWeight: "bold",
        display: "inline-block",
      }}
    >
      Shop Products
    </Link>
  </div>
</section>

      {/* Featured Products Section */}
      <section style={{ padding: "28px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2>Featured Collection</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 12,
            }}
          >
            {featured.map(p => (
              <article key={p.id} style={{ border: "1px solid #ddd", padding: 12 }}>
                <Link to={`/products/${p.id}`}>
                  <img
                    src={p.image}
                    alt={p.title}
                    style={{ height: 140, objectFit: "contain" }}
                  />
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
