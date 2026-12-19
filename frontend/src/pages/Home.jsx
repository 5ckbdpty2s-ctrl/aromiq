import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PerfumeCard from "../components/PerfumeCard";
import { getPerfumes } from "../api";
import { STORE } from "../config";

// A page is just a component (Week 4).
const Home = ({ onAddToCart }) => {
  const [featured, setFeatured] = useState([]);

  // Runs once when the page opens: load perfumes, keep the first 3.
  useEffect(() => {
    getPerfumes()
      .then((data) => setFeatured(data.slice(0, 3)))
      .catch(() => setFeatured([])); // if the API is off, just show no cards
  }, []);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Fine fragrances</p>
        <h2>Welcome to {STORE.name}</h2>
        <p>Hand-picked perfumes in every size, from travel minis to grand bottles.</p>
        <Link to="/perfumes" className="btn">Shop the collection</Link>
      </section>

      {featured.length > 0 && (
        <section>
          <h2 className="section-title">Featured</h2>
          <div className="grid">
            {featured.map((p) => (
              <PerfumeCard key={p.id} perfume={p} onAddToCart={onAddToCart} />
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default Home;
