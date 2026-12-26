
import { useEffect, useRef, useState } from "react";
import { imageSrc } from "../api";
import { money } from "../config";

const PerfumeCard = ({ perfume, onAddToCart }) => {
  const [selected, setSelected] = useState(0);
  const [added, setAdded] = useState(false);

  const timerRef = useRef(null);

  const sizes = Array.isArray(perfume.sizes)
    ? perfume.sizes
    : [];

  const size = sizes[selected] || sizes[0];
  const inStock = size && size.stock > 0;

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const handleAdd = () => {
    if (!size || !inStock || !onAddToCart) return;

    onAddToCart(perfume, size);

    setAdded(true);

    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <article className="luxury-perfume-card">

      {/* PRODUCT IMAGE */}
      <div className="luxury-card-image">

        {perfume.isBestInStore && (
          <span className="luxury-card-badge">
            <span>✦</span> BEST SELLER
          </span>
        )}

        <img
          src={imageSrc(perfume.imageUrl)}
          alt={perfume.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = imageSrc("");
          }}
        />

        <div className="luxury-card-image-overlay">
          <span>AROMIQ PERFUMES</span>
        </div>
      </div>

      {/* PRODUCT INFORMATION */}
      <div className="luxury-card-content">

        <div className="luxury-card-heading">
          <span className="luxury-card-brand">
            {perfume.brand || "AROMIQ COLLECTION"}
          </span>

          <span className="luxury-card-symbol">✦</span>
        </div>

        <h3 className="luxury-card-name">
          {perfume.name}
        </h3>

        <p className="luxury-card-description">
          {perfume.description || "Discover your signature fragrance."}
        </p>

        <div className="luxury-card-divider" />

        {/* SIZE SELECTION */}
        <div className="luxury-size-section">
          <span className="luxury-size-label">
            SELECT SIZE
          </span>

          <div className="luxury-size-options">
            {sizes.map((s, index) => (
              <button
                type="button"
                key={`${s.sizeMl}-${index}`}
                className={
                  index === selected
                    ? "luxury-size-btn active"
                    : "luxury-size-btn"
                }
                onClick={() => setSelected(index)}
                aria-pressed={index === selected}
              >
                {s.sizeMl} ml
              </button>
            ))}
          </div>
        </div>

        {/* PRICE AND STOCK */}
        <div className="luxury-card-purchase">

          {size ? (
            <>
              <div className="luxury-price-area">
                <span className="luxury-price-label">
                  PRICE
                </span>

                <span className="luxury-card-price">
                  {money(size.price)}
                </span>
              </div>

              <span
                className={
                  size.stock === 0
                    ? "luxury-stock out"
                    : size.stock < 5
                    ? "luxury-stock low"
                    : "luxury-stock"
                }
              >
                <span className="luxury-stock-dot" />

                {size.stock === 0
                  ? "Out of stock"
                  : size.stock < 5
                  ? `Only ${size.stock} left`
                  : "Available"}
              </span>
            </>
          ) : (
            <span className="luxury-stock out">
              No sizes available
            </span>
          )}

        </div>

        {/* ADD TO CART */}
        {onAddToCart && (
          <button
            type="button"
            className={`luxury-add-btn ${added ? "added" : ""}`}
            onClick={handleAdd}
            disabled={!inStock || !size}
          >
            {added ? (
              <>
                <span>✓</span> ADDED TO CART
              </>
            ) : !size || !inStock ? (
              "CURRENTLY UNAVAILABLE"
            ) : (
              <>
                ADD TO CART <span>↗</span>
              </>
            )}
          </button>
        )}

      </div>
    </article>
  );
};

export default PerfumeCard;
