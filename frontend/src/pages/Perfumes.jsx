
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PerfumeCard from "../components/PerfumeCard";
import StoreProductCard from "../components/StoreProductCard";
import { getPerfumes, getStoreProducts } from "../api";
import "./StoreProducts.css";

const CATEGORIES = [
  "All",
  "Perfumes",
  "Original",
  "Men",
  "Women",
  "Unisex",
  "Musk",
  "Deodorants",
  "Perfume Sprays",
];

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
        console.error("Perfume loading error:", results[0].reason);
      }

      if (results[1].status === "fulfilled") {
        const products = Array.isArray(results[1].value)
          ? results[1].value
          : [];

        const getProductType = (product) =>
          (product.type || "")
            .toLowerCase()
            .replace(/[\s_-]/g, "");

        setDeodorants(
          products.filter(
            (product) => getProductType(product) === "deodorant"
          )
        );

        setSprays(
          products.filter(
            (product) => getProductType(product) === "perfumespray"
          )
        );
      } else {
        setDeodorants([]);
        setSprays([]);
        messages.push("Could not load store products.");
        console.error("Store products loading error:", results[1].reason);
      }

      setErrors(messages);
      setLoading(false);
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  // SEARCH
  const matchesSearch = (product) => {
    const query = search.trim().toLowerCase();

    if (!query) return true;

    const searchableText = [
      product.name,
      product.brand,
      product.description,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  };

  // GENDER
  const getGenderCategory = (perfume) => {
    const gender = (perfume.gender || "Unisex").toLowerCase();

    if (gender === "men") return "Men";
    if (gender === "women") return "Women";

    return "Unisex";
  };

  // FILTERED DATA
  const filtered = useMemo(() => {
    const matchingPerfumes = perfumes.filter(matchesSearch);
    const matchingDeodorants = deodorants.filter(matchesSearch);
    const matchingSprays = sprays.filter(matchesSearch);

    const original = matchingPerfumes.filter(
      (p) => p.isOriginal === true
    );

    const regular = matchingPerfumes.filter(
      (p) => p.isOriginal !== true
    );

    return {
      allPerfumes: matchingPerfumes,
      original,
      men: regular.filter(
        (p) => getGenderCategory(p) === "Men"
      ),
      women: regular.filter(
        (p) => getGenderCategory(p) === "Women"
      ),
      unisex: regular.filter(
        (p) => getGenderCategory(p) === "Unisex"
      ),
      musk: matchingPerfumes.filter((p) => {
        const text = `${p.name || ""} ${p.brand || ""}`.toLowerCase();
        return text.includes("musk");
      }),
      deodorants: matchingDeodorants,
      sprays: matchingSprays,
    };
  }, [perfumes, deodorants, sprays, search]);

  // CATEGORY COUNTS
  const categoryCounts = {
    All:
      filtered.allPerfumes.length +
      filtered.deodorants.length +
      filtered.sprays.length,
    Perfumes: filtered.allPerfumes.length,
    Original: filtered.original.length,
    Men: filtered.men.length,
    Women: filtered.women.length,
    Unisex: filtered.unisex.length,
    Musk: filtered.musk.length,
    Deodorants: filtered.deodorants.length,
    "Perfume Sprays": filtered.sprays.length,
  };

  const totalVisible = category === "All"
    ? categoryCounts.All
    : category === "Perfumes"
    ? categoryCounts.Perfumes
    : categoryCounts[category] || 0;

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
  };

  // PERFUME SECTION
  const renderPerfumeSection = (title, items, subtitle) => {
    if (!items.length) return null;

    return (
      <section className="luxury-product-section" key={title}>
        <div className="luxury-product-heading">
          <div>
            <span className="luxury-section-label">
              {subtitle || "AROMIQ PERFUMES"}
            </span>

            <h2>{title}</h2>
          </div>

          <span className="luxury-product-count">
            {String(items.length).padStart(2, "0")}{" "}
            {items.length === 1 ? "FRAGRANCE" : "FRAGRANCES"}
          </span>
        </div>

        <div className="luxury-product-grid">
          {items.map((perfume) => (
            <div className="luxury-product-card" key={perfume.id}>
              <PerfumeCard
                perfume={perfume}
                onAddToCart={onAddToCart}
              />
            </div>
          ))}
        </div>
      </section>
    );
  };

  // STORE PRODUCT SECTION
  const renderStoreSection = (title, items) => {
    if (!items.length) return null;

    return (
      <section className="luxury-product-section" key={title}>
        <div className="luxury-product-heading">
          <div>
            <span className="luxury-section-label">
              MORE TO DISCOVER
            </span>

            <h2>{title}</h2>
          </div>

          <span className="luxury-product-count">
            {String(items.length).padStart(2, "0")} PRODUCTS
          </span>
        </div>

        <div className="store-products-grid">
          {items.map((product) => (
            <div
              className="luxury-product-card"
              key={`${product.type}-${product.id}`}
            >
              <StoreProductCard
                product={product}
                onAddToCart={onAddToCart}
              />
            </div>
          ))}
        </div>
      </section>
    );
  };

  // DISPLAY SELECTED CATEGORY
  const renderResults = () => {
    switch (category) {
      case "Perfumes":
        return (
          <>
            {renderPerfumeSection(
              "Original Perfumes",
              filtered.original
            )}

            {renderPerfumeSection(
              "Men's Perfumes",
              filtered.men
            )}

            {renderPerfumeSection(
              "Women's Perfumes",
              filtered.women
            )}

            {renderPerfumeSection(
              "Unisex Perfumes",
              filtered.unisex
            )}
          </>
        );

      case "Original":
        return renderPerfumeSection(
          "Original Perfumes",
          filtered.original
        );

      case "Men":
        return renderPerfumeSection(
          "Men's Perfumes",
          filtered.men
        );

      case "Women":
        return renderPerfumeSection(
          "Women's Perfumes",
          filtered.women
        );

      case "Unisex":
        return renderPerfumeSection(
          "Unisex Perfumes",
          filtered.unisex
        );

      case "Musk":
        return renderPerfumeSection(
          "Musk Perfumes",
          filtered.musk
        );

      case "Deodorants":
        return renderStoreSection(
          "Deodorants",
          filtered.deodorants
        );

      case "Perfume Sprays":
        return renderStoreSection(
          "Perfume Sprays",
          filtered.sprays
        );

      default:
        return (
          <>
            {renderPerfumeSection(
              "Original Perfumes",
              filtered.original
            )}

            {renderPerfumeSection(
              "Men's Perfumes",
              filtered.men
            )}

            {renderPerfumeSection(
              "Women's Perfumes",
              filtered.women
            )}

            {renderPerfumeSection(
              "Unisex Perfumes",
              filtered.unisex
            )}

            {renderStoreSection(
              "Deodorants",
              filtered.deodorants
            )}

            {renderStoreSection(
              "Perfume Sprays",
              filtered.sprays
            )}
          </>
        );
    }
  };

  if (loading) {
    return (
      <main className="luxury-loading">
        <span>✦</span>
        <p>Preparing our collection...</p>
      </main>
    );
  }

  return (
    <main className="luxury-perfumes-page">

      {/* COLLECTION HERO */}
      <section className="luxury-collection-hero">
        <div className="luxury-collection-overlay" />

        <div className="luxury-collection-content">
          <span className="luxury-section-label">
            THE AROMIQ COLLECTION
          </span>

          <div className="luxury-collection-line" />

          <h1>
            Discover your
            <br />
            <em>signature fragrance.</em>
          </h1>

          <p>
            A collection of scents chosen to make
            every moment unforgettable.
          </p>

          <span className="luxury-collection-decoration">
            ✦
          </span>
        </div>

        <div className="luxury-collection-side">
          THE ART OF FRAGRANCE
        </div>
      </section>

      {/* CATALOG */}
      <section className="luxury-catalog">

        {/* CATALOG HEADING */}
        <div className="luxury-catalog-heading">
          <div>
            <span className="luxury-section-label">
              FIND YOUR FRAGRANCE
            </span>

            <h2>Our Collection</h2>

            <p>
              Explore our fragrances and discover your next signature scent.
            </p>
          </div>

          <Link
            to="/my-perfume-lab"
            className="luxury-lab-prompt"
          >
            <span>✦</span>

            <div>
              <strong>Need help choosing?</strong>
              <small>Discover your scent with My Perfume Lab ↗</small>
            </div>
          </Link>
        </div>

        {/* FILTER PANEL */}
        <div className="luxury-filter-panel">

          <div className="luxury-filter-top">
            <div className="luxury-search-wrap">
              <span className="luxury-search-icon">⌕</span>

              <input
                type="search"
                placeholder="Search fragrances, brands..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search fragrances and products"
              />

              {search && (
                <button
                  type="button"
                  className="luxury-clear-search"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <span className="luxury-results-count">
              {totalVisible} {totalVisible === 1 ? "RESULT" : "RESULTS"}
            </span>
          </div>

          <div className="luxury-category-heading">
            <span>EXPLORE BY CATEGORY</span>

            {(search || category !== "All") && (
              <button
                type="button"
                className="luxury-reset-filters"
                onClick={clearFilters}
              >
                Reset filters ↺
              </button>
            )}
          </div>

          <div className="luxury-category-list">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={`luxury-category-btn ${
                  category === item ? "active" : ""
                }`}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                <span>
                  {item === "All" ? "All Products" : item}
                </span>

                <small>{categoryCounts[item]}</small>
              </button>
            ))}
          </div>
        </div>

        {/* ERRORS */}
        {errors.map((message) => (
          <div className="luxury-error" key={message}>
            <span>!</span>
            {message}
          </div>
        ))}

        {/* RESULTS */}
        <div className="luxury-results-area">
          {totalVisible > 0 ? (
            renderResults()
          ) : (
            <div className="luxury-no-results">
              <span>✦</span>

              <h2>No fragrances found</h2>

              <p>
                We couldn't find anything matching your selection.
                Try another category or search term.
              </p>

              <button
                type="button"
                className="luxury-primary-btn"
                onClick={clearFilters}
              >
                View All Products <span>↗</span>
              </button>
            </div>
          )}
        </div>

      </section>
    </main>
  );
};

export default Perfumes;
