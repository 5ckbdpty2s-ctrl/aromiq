
import { imageSrc } from "../api";
import { money } from "../config";

const StoreProductCard = ({ product, onAddToCart }) => {
  const outOfStock = Number(product.stock) <= 0;

  return (
    <article className="luxury-store-card">
      <div className="luxury-store-image">
        {product.imageUrl ? (
          <img
            src={imageSrc(product.imageUrl)}
            alt={product.name || "Aromiq product"}
            loading="lazy"
          />
        ) : (
          <div className="luxury-store-no-image">
            <span>AROMIQ</span>
            <small>PERFUMES</small>
          </div>
        )}

        <span className="luxury-store-category">
          {product.type || "COLLECTION"}
        </span>

        {outOfStock && (
          <div className="luxury-store-out-of-stock">
            Out of stock
          </div>
        )}
      </div>

      <div className="luxury-store-content">
        {product.brand && (
          <p className="luxury-store-brand">
            {product.brand}
          </p>
        )}

        <h3 className="luxury-store-name">
          {product.name}
        </h3>

        {product.description && (
          <p className="luxury-store-description">
            {product.description}
          </p>
        )}

        <div className="luxury-store-divider" />

        <div className="luxury-store-bottom">
          <div className="luxury-store-price">
            <span>PRICE</span>
            <strong>
              {money(Number(product.price) || 0)}
            </strong>
          </div>

          <button
            type="button"
            className="luxury-store-add"
            disabled={outOfStock}
            onClick={() => onAddToCart(product)}
          >
            <span>
              {outOfStock ? "Unavailable" : "Add to cart"}
            </span>
            {!outOfStock && <span className="luxury-store-arrow">↗</span>}
          </button>
        </div>
      </div>
    </article>
  );
};

export default StoreProductCard;
