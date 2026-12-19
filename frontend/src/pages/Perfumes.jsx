
import { useState, useEffect } from "react";
import PerfumeCard from "../components/PerfumeCard";
import { getPerfumes } from "../api";

const Perfumes = ({ onAddToCart }) => {
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    getPerfumes()
      .then((data) => setPerfumes(data))
      .catch(() =>
        setError("Could not load perfumes. Please try again later.")
      )
      .finally(() => setLoading(false));
  }, []);

  const getCategory = (perfume) => {
    const gender = (perfume.gender || "Unisex").toLowerCase();

    if (gender === "men") return "Men";
    if (gender === "women") return "Women";

    return "Unisex";
  };

  const visible = perfumes.filter((p) => {
    const nameAndBrand = `${p.name || ""} ${p.brand || ""}`.toLowerCase();

    const matchesSearch = nameAndBrand.includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      (category === "Musk"
        ? nameAndBrand.includes("musk")
        : getCategory(p) === category);

    return matchesSearch && matchesCategory;
  });

  const renderSection = (title, items) => {
    if (items.length === 0) return null;

    return (
      <div className="perfume-category">
        <h2 className="section-title">{title}</h2>

        <div className="grid">
          {items.map((p) => (
            <PerfumeCard
              key={p.id}
              perfume={p}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    );
  };

  if (loading) return <p>Loading...</p>;

  return (
    <section className="perfumes-page">
      <h1 className="section-title">Our Perfumes</h1>

      <div className="perfume-filters">
        <input
          className="search"
          placeholder="Search by name or brand..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="category-filters">
          {["All", "Men", "Women", "Unisex", "Musk"].map((item) => (
            <button
              key={item}
              type="button"
              className={`category-filter ${
                category === item ? "active" : ""
              }`}
              onClick={() => setCategory(item)}
            >
              {item === "All" ? "All Perfumes" : item}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      {!error && (
        <>
          {category === "All" ? (
            <>
              {renderSection(
                "Men's Perfumes",
                visible.filter((p) => getCategory(p) === "Men")
              )}

              {renderSection(
                "Women's Perfumes",
                visible.filter((p) => getCategory(p) === "Women")
              )}

              {renderSection(
                "Unisex Perfumes",
                visible.filter((p) => getCategory(p) === "Unisex")
              )}
            </>
          ) : (
            renderSection(
              category === "Musk" ? "Musk Perfumes" : `${category}'s Perfumes`,
              visible
            )
          )}

          {visible.length === 0 && (
            <p className="no-perfumes">No perfumes found.</p>
          )}
        </>
      )}
    </section>
  );
};

export default Perfumes;
