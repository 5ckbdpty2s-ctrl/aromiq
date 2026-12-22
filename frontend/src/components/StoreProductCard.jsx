import { imageSrc } from "../api";
import { money } from "../config";

const StoreProductCard = ({ product, onAddToCart }) => {
  const outOfStock = Number(product.stock) <= 0;

  return (
    <article className="store-product-card">
      <div className="store-product-image">
        {product.imageUrl ? (
          <img
            src={imageSrc(product.imageUrl)}
            alt={product.name}
          />
        ) : (
          <div className="store-product-no-image">
            AROMIQ
          </div>
        )}

        {outOfStock && (
          <span className="store-product-stock">
            Out of stock
          </span>
        )}
      </div>

      <div className="store-product-info">
        <p className="store-product-brand">
          {product.brand}
        </p>

        <h3>{product.name}</h3>

        {product.description && (
          <p className="store-product-description">
            {product.description}
          </p>
        )}

        <div className="store-product-bottom">
          <strong>{money(Number(product.price) || 0)}</strong>

          <button
            type="button"
            className="store-product-add"
            disabled={outOfStock}
            onClick={() => onAddToCart(product)}
          >
            {outOfStock ? "Unavailable" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default StoreProductCard;