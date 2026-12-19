import { useState } from "react";
import { imageSrc } from "../api";
import { money } from "../config";

// Props (read-only, parent -> child):
//   perfume     = object coming from the API (has a sizes array)
//   onAddToCart = function from App: onAddToCart(perfume, size)
const PerfumeCard = ({ perfume, onAddToCart }) => {
  // State: which size button is selected (index in the sizes array)
  const [selected, setSelected] = useState(0);
  // State: true for a moment after "Add to cart" is clicked
  const [added, setAdded] = useState(false);

  const sizes = perfume.sizes || [];
  const size = sizes[selected]; // the selected size object {sizeMl, price, stock}
  const inStock = size && size.stock > 0;

  function handleAdd() {
    onAddToCart(perfume, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="card">
      <div className="card-img">
        <img
          src={imageSrc(perfume.imageUrl)}
          alt={perfume.name}
          onError={(e) => {
            e.target.onerror = null; // avoid an infinite loop
            e.target.src = imageSrc("");
          }}
        />
      </div>

      <div className="card-body">
        <p className="brand">{perfume.brand}</p>
        <h3>{perfume.name}</h3>
        <p className="description">{perfume.description}</p>

        {/* One button per size; clicking changes state -> price updates */}
        <div className="sizes">
          {sizes.map((s, index) => (
            <button
              key={s.sizeMl}
              className={index === selected ? "size-btn active" : "size-btn"}
              onClick={() => setSelected(index)}
            >
              {s.sizeMl} ml
            </button>
          ))}
        </div>

        {size ? (
          <>
            <p className="price">{money(size.price)}</p>
            {/* Conditional rendering with ternaries (Week 2) */}
            <p className={size.stock === 0 ? "stock out" : size.stock < 5 ? "stock low" : "stock"}>
              {size.stock === 0
                ? "Out of stock"
                : size.stock < 5
                ? `Only ${size.stock} left`
                : `In stock: ${size.stock}`}
            </p>
          </>
        ) : (
          <p className="stock out">No sizes available</p>
        )}

        {onAddToCart &&
          (inStock ? (
            <button className={added ? "btn btn-added" : "btn"} onClick={handleAdd}>
              {added ? "Added to cart ✓" : "Add to cart"}
            </button>
          ) : (
            <span className="btn btn-disabled">Unavailable</span>
          ))}
      </div>
    </div>
  );
};

export default PerfumeCard;
