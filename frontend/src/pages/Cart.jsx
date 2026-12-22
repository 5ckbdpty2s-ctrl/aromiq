import { useState } from "react";
import { Link } from "react-router-dom";
import { imageSrc } from "../api";
import { money, orderLink } from "../config";

const Cart = ({ cart, onChangeQty, onRemove, onClear }) => {
  const [customer, setCustomer] = useState("");
  const [note, setNote] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return (
      <section>
        <h2 className="section-title">Your cart</h2>
        <p>Your cart is empty.</p>

        <Link to="/perfumes" className="btn">
          Browse our collection
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-title">Your cart</h2>

      <div className="cart">
        <div className="cart-items">
          {cart.map((item) => {
            const isStoreProduct = !item.sizeMl;

            const productDescription = isStoreProduct
              ? item.productType === "Deodorant"
                ? "Deodorant"
                : item.productType === "PerfumeSpray"
                ? "Perfume Spray"
                : "Product"
              : `${item.sizeMl} ml`;

            return (
              <div className="cart-item" key={item.key}>
                <img
                  src={imageSrc(item.imageUrl)}
                  alt={item.name}
                />

                <div className="cart-info">
                  <p className="brand">{item.brand}</p>
                  <h3>{item.name}</h3>

                  <p className="cart-size">
                    {productDescription} &middot; {money(item.price)}
                  </p>
                </div>

                <div className="qty">
                  <button
                    type="button"
                    onClick={() => onChangeQty(item.key, -1)}
                    disabled={item.qty <= 1}
                    aria-label="Less"
                  >
                    &minus;
                  </button>

                  <span>{item.qty}</span>

                  <button
                    type="button"
                    onClick={() => onChangeQty(item.key, 1)}
                    disabled={item.qty >= item.stock}
                    aria-label="More"
                  >
                    +
                  </button>
                </div>

                <p className="line-total">
                  {money(item.price * item.qty)}
                </p>

                <button
                  type="button"
                  className="remove"
                  onClick={() => onRemove(item.key)}
                  aria-label="Remove"
                >
                  &times;
                </button>
              </div>
            );
          })}
        </div>

        <aside className="summary">
          <h3>Order summary</h3>

          <p className="summary-total">
            <span>Total</span>
            <strong>{money(total)}</strong>
          </p>

          <label htmlFor="customer">
            Your name (optional)
          </label>

          <input
            id="customer"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
          />

          <label htmlFor="note">
            Note (optional)
          </label>

          <textarea
            id="note"
            rows="3"
            placeholder="Delivery area, gift wrap..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <a
            className="btn btn-whatsapp"
            href={orderLink(cart, customer, note)}
            target="_blank"
            rel="noreferrer"
          >
            Send order on WhatsApp
          </a>

          <p className="hint">
            WhatsApp opens with your order already written.
            Press send to place it.
          </p>

          <button
            type="button"
            className="btn-outline"
            onClick={onClear}
          >
            Clear cart
          </button>
        </aside>
      </div>
    </section>
  );
};

export default Cart;