import { useState, useEffect } from "react";
import PerfumeCard from "../components/PerfumeCard";
import StoreProductCard from "../components/StoreProductCard";
import { getPerfumes, getStoreProducts } from "../api";
import "./StoreProducts.css";

const Perfumes = ({ onAddToCart }) => {
  const [perfumes, setPerfumes] = useState([]);
  const [deodorants, setDeodorants] = useState([]);
  const [sprays, setSprays] = useState([]);

  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const results = await Promise.allSettled([
          getPerfumes(),
          getStoreProducts(),
        ]);

        if (!active) return;

        const messages = [];

        if (results[0].status === "fulfilled") {
          setPerfumes(
            Array.isArray(results[0].value)
              ? results[0].value
              : []
          );
        } else {
          setPerfumes([]);
          messages.push("Could not load perfumes.");
          console.error(results[0].reason);
        }

        if (results[1].status === "fulfilled") {
          const products = Array.isArray(results[1].value)
            ? results[1].value
            : [];

          console.log("All store products:", products);

          setDeodorants(
            products.filter(
              (p) =>
                (p.type || "").toLowerCase() === "deodorant"
            )
          );

          setSprays(
            products.filter(
              (p) =>
                (p.type || "").toLowerCase() === "perfumespray"
            )
          );
        } else {
          setDeodorants([]);
          setSprays([]);
          messages.push("Could not load deodorants and perfume sprays.");
          console.error(results[1].reason);
        }

        setErrors(messages);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  const getGenderCategory = (perfume) => {
    const gender = (perfume.gender || "Unisex").toLowerCase();

    if (gender === "men") return "Men";
    if (gender === "women") return "Women";

    return "Unisex";
  };

  const matchesSearch = (product) => {
    const nameAndBrand =
      `${product.name || ""} ${product.brand || ""}`.toLowerCase();

    return nameAndBrand.includes(search.trim().toLowerCase());
  };

  const originalPerfumes = perfumes.filter(
    (p) => p.isOriginal === true && matchesSearch(p)
  );

  const regularPerfumes = perfumes.filter(
    (p) => p.isOriginal !== true && matchesSearch(p)
  );

  const visiblePerfumes = perfumes.filter((p) => {
    if (!matchesSearch(p)) return false;

    if (category === "All" || category === "Perfumes") return true;

    if (category === "Original") {
      return p.isOriginal === true;
    }

    const nameAndBrand =
      `${p.name || ""} ${p.brand || ""}`.toLowerCase();

    if (category === "Musk") {
      return nameAndBrand.includes("musk");
    }

    return (
      p.isOriginal !== true &&
      getGenderCategory(p) === category
    );
  });

  const visibleDeodorants = deodorants.filter(matchesSearch);
  const visibleSprays = sprays.filter(matchesSearch);

  const renderPerfumeSection = (title, items) => {
    if (items.length === 0) return null;

    return (
      <div className="perfume-category" key={title}>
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

  const renderStoreSection = (title, items) => {
    if (items.length === 0) return null;

    return (
      <div className="perfume-category store-product-section" key={title}>
        <h2 className="section-title">{title}</h2>

        <div className="store-products-grid">
          {items.map((product) => (
            <StoreProductCard
              key={`${product.type}-${product.id}`}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    );
  };

  if (loading) {
    return <p className="loading-text">Loading products...</p>;
  }

  return (
    <section className="perfumes-page">
      <h1 className="section-title">Our Collection</h1>

      <div className="perfume-filters">
        <input
          className="search"
          placeholder="Search by name or brand..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="category-filters">
          {[
            "All",
            "Perfumes",
            "Original",
            "Men",
            "Women",
            "Unisex",
            "Musk",
            "Deodorants",
            "Perfume Sprays",
          ].map((item) => (
            <button
              key={item}
              type="button"
              className={`category-filter ${
                category === item ? "active" : ""
              }`}
              onClick={() => setCategory(item)}
            >
              {item === "All" ? "All Products" : item}
            </button>
          ))}
        </div>
      </div>

      {errors.map((message) => (
        <p className="error" key={message}>{message}</p>
      ))}

      {category === "All" && (
        <>
          {renderPerfumeSection("Original Perfumes", originalPerfumes)}

          {renderPerfumeSection(
            "Men's Perfumes",
            regularPerfumes.filter(
              (p) => getGenderCategory(p) === "Men"
            )
          )}

          {renderPerfumeSection(
            "Women's Perfumes",
            regularPerfumes.filter(
              (p) => getGenderCategory(p) === "Women"
            )
          )}

          {renderPerfumeSection(
            "Unisex Perfumes",
            regularPerfumes.filter(
              (p) => getGenderCategory(p) === "Unisex"
            )
          )}

          {renderStoreSection("Deodorants", visibleDeodorants)}
          {renderStoreSection("Perfume Sprays", visibleSprays)}

          {perfumes.length === 0 &&
            deodorants.length === 0 &&
            sprays.length === 0 && (
              <p className="no-perfumes">No products available.</p>
            )}
        </>
      )}

      {category === "Perfumes" && (
        <>
          {renderPerfumeSection("Original Perfumes", originalPerfumes)}

          {renderPerfumeSection(
            "Men's Perfumes",
            regularPerfumes.filter(
              (p) => getGenderCategory(p) === "Men"
            )
          )}

          {renderPerfumeSection(
            "Women's Perfumes",
            regularPerfumes.filter(
              (p) => getGenderCategory(p) === "Women"
            )
          )}

          {renderPerfumeSection(
            "Unisex Perfumes",
            regularPerfumes.filter(
              (p) => getGenderCategory(p) === "Unisex"
            )
          )}

          {visiblePerfumes.length === 0 && (
            <p className="no-perfumes">No perfumes found.</p>
          )}
        </>
      )}

      {category === "Original" &&
        renderPerfumeSection("Original Perfumes", visiblePerfumes)}

      {category === "Men" &&
        renderPerfumeSection("Men's Perfumes", visiblePerfumes)}

      {category === "Women" &&
        renderPerfumeSection("Women's Perfumes", visiblePerfumes)}

      {category === "Unisex" &&
        renderPerfumeSection("Unisex Perfumes", visiblePerfumes)}

      {category === "Musk" &&
        renderPerfumeSection("Musk Perfumes", visiblePerfumes)}

      {category === "Deodorants" && (
        <>
          {renderStoreSection("Deodorants", visibleDeodorants)}

          {visibleDeodorants.length === 0 && (
            <p className="no-perfumes">No deodorants found.</p>
          )}
        </>
      )}

      {category === "Perfume Sprays" && (
        <>
          {renderStoreSection("Perfume Sprays", visibleSprays)}

          {visibleSprays.length === 0 && (
            <p className="no-perfumes">No perfume sprays found.</p>
          )}
        </>
      )}
    </section>
  );
};

export default Perfumes;