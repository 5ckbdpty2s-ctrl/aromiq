
import { useState } from "react";
import { Link } from "react-router-dom";
import { imageSrc, API_HOST } from "../api";
import { money, orderLink } from "../config";

const Cart = ({ cart, onChangeQty, onRemove, onClear }) => {
  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.qty),
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + Number(item.qty),
    0
  );

  // Convert custom perfume notes into the format expected by the API.
  function formatNotes(selectedNotes) {
    if (!selectedNotes) return [];

    if (Array.isArray(selectedNotes)) {
      return selectedNotes;
    }

    return ["Top", "Middle", "Base"].flatMap((role) => {
      const notes = selectedNotes[role] || [];

      return notes.map((name) => ({
        role,
        name,
      }));
    });
  }

  // Prepare cart items for the backend.
  function prepareOrderItems() {
    return cart.map((item) => ({
      productType: item.productType,
      productId: item.isCustom ? null : item.id,
      sizeMl: item.sizeMl || null,
      quantity: Number(item.qty),
      isCustom: Boolean(item.isCustom),

      name: item.isCustom ? item.name : null,

      gender: item.gender || null,
      personality: item.personality || null,
      intensity: item.intensity || null,

      bottleId: item.isCustom ? item.bottleId : null,

      selectedNotes: item.isCustom
        ? formatNotes(item.selectedNotes)
        : [],
    }));
  }

  async function handleCheckout(e) {
    e.preventDefault();

    setError("");

    if (cart.length === 0) {
      setError("Your shopping cart is empty.");
      return;
    }

    if (!customer.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    if (!address.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    setLoading(true);

    try {
      const orderRequest = {
        customerName: customer.trim(),
        phone: phone.trim(),
        deliveryAddress: address.trim(),
        note: note.trim(),
        items: prepareOrderItems(),
      };

      const response = await fetch(`${API_HOST}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderRequest),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to save your order. Please try again."
        );
      }

      const savedOrder = data.order;

      if (!savedOrder || !savedOrder.orderNumber) {
        throw new Error(
          "The order was saved, but its confirmation number was not returned."
        );
      }

      // Prepare the existing WhatsApp message.
      const whatsappUrl = new URL(
        orderLink(cart, customer, note)
      );

      const existingMessage =
        whatsappUrl.searchParams.get("text") || "";

      // Add saved order information.
      const updatedMessage = [
        existingMessage,
        "",
        "ORDER CONFIRMATION",
        `Order Number: ${savedOrder.orderNumber}`,
        `Customer: ${customer.trim()}`,
        `Phone: ${phone.trim()}`,
        `Delivery Address: ${address.trim()}`,
        `Total: ${money(savedOrder.total)}`,
      ].join("\n");

      whatsappUrl.searchParams.set("text", updatedMessage);

      // Clear the cart only after the backend saves the order.
      onClear();

      // Redirect to WhatsApp with the saved order.
      window.location.href = whatsappUrl.toString();
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );

      setLoading(false);
    }
  }

  if (cart.length === 0) {
    return (
      <section className="luxury-cart-page">
        <div className="luxury-cart-empty">
          <span className="luxury-cart-eyebrow">
            AROMIQ PERFUMES
          </span>

          <div className="luxury-cart-empty-icon">
            ♡
          </div>

          <h1>Your cart is waiting</h1>

          <p>
            Your next signature scent is just a discovery away.
            Explore our collection and find something unforgettable.
          </p>

          <Link to="/perfumes" className="luxury-cart-browse">
            Discover the collection <span>↗</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="luxury-cart-page">
      <div className="luxury-cart-heading">
        <div>
          <span className="luxury-cart-eyebrow">
            YOUR SELECTION
          </span>

          <h1>Your Shopping Cart</h1>

          <p>
            Carefully selected fragrances and essentials.
          </p>
        </div>

        <div className="luxury-cart-count">
          <span>{totalItems}</span>
          <small>{totalItems === 1 ? "ITEM" : "ITEMS"}</small>
        </div>
      </div>

      <div className="luxury-cart-layout">
        <div className="luxury-cart-products">
          <div className="luxury-cart-products-heading">
            <span>PRODUCT DETAILS</span>
            <span>YOUR SELECTION</span>
          </div>

          {cart.map((item) => {
            const isStoreProduct = !item.sizeMl;

            const productDescription = item.isCustom
              ? `${item.sizeMl} ml · Custom Perfume`
              : isStoreProduct
                ? item.productType === "Deodorant"
                  ? "Deodorant"
                  : item.productType === "PerfumeSpray"
                    ? "Perfume Spray"
                    : "Product"
                : `${item.sizeMl} ml`;

            return (
              <article className="luxury-cart-item" key={item.key}>
                <div className="luxury-cart-product-image">
                  {item.imageUrl ? (
                    <img
                      src={imageSrc(item.imageUrl)}
                      alt={item.name}
                    />
                  ) : (
                    <span>AROMIQ</span>
                  )}
                </div>

                <div className="luxury-cart-product-info">
                  <span className="luxury-cart-brand">
                    {item.brand || "AROMIQ PERFUMES"}
                  </span>

                  <h3>{item.name}</h3>

                  <p className="luxury-cart-size">
                    {productDescription}
                  </p>

                  {item.isCustom && item.bottleName && (
                    <p className="luxury-cart-size">
                      Bottle: {item.bottleName}
                    </p>
                  )}

                  <p className="luxury-cart-unit-price">
                    {money(item.price)} <span>/ unit</span>
                  </p>

                  <button
                    type="button"
                    className="luxury-cart-mobile-remove"
                    onClick={() => onRemove(item.key)}
                  >
                    Remove item
                  </button>
                </div>

                <div className="luxury-cart-quantity">
                  <span className="luxury-cart-label">
                    QUANTITY
                  </span>

                  <div className="luxury-quantity-control">
                    <button
                      type="button"
                      onClick={() => onChangeQty(item.key, -1)}
                      disabled={item.qty <= 1}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.qty}</span>

                    <button
                      type="button"
                      onClick={() => onChangeQty(item.key, 1)}
                      disabled={item.qty >= item.stock}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="luxury-cart-line-total">
                  <span className="luxury-cart-label">
                    SUBTOTAL
                  </span>

                  <strong>
                    {money(item.price * item.qty)}
                  </strong>

                  <button
                    type="button"
                    className="luxury-cart-desktop-remove"
                    onClick={() => onRemove(item.key)}
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </div>
              </article>
            );
          })}

          <div className="luxury-cart-footer">
            <Link to="/perfumes">
              <span>←</span> Continue shopping
            </Link>

            <button
              type="button"
              onClick={onClear}
              disabled={loading}
            >
              Clear shopping cart
            </button>
          </div>
        </div>

        <aside className="luxury-cart-summary">
          <span className="luxury-cart-eyebrow">
            YOUR ORDER
          </span>

          <h2>Order Summary</h2>

          <div className="luxury-cart-summary-line">
            <span>Products</span>
            <strong>{totalItems} items</strong>
          </div>

          <div className="luxury-cart-summary-line">
            <span>Subtotal</span>
            <strong>{money(total)}</strong>
          </div>

          <div className="luxury-cart-summary-total">
            <span>Total</span>
            <strong>{money(total)}</strong>
          </div>

          <p className="luxury-cart-summary-note">
            Delivery details and any additional charges can be
            confirmed through WhatsApp.
          </p>

          <form
            className="luxury-cart-form"
            onSubmit={handleCheckout}
          >
            <label htmlFor="customer">
              YOUR NAME <span>REQUIRED</span>
            </label>

            <input
              id="customer"
              type="text"
              placeholder="Enter your full name"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              maxLength={100}
              required
              disabled={loading}
            />

            <label htmlFor="phone">
              PHONE NUMBER <span>REQUIRED</span>
            </label>

            <input
              id="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={30}
              required
              disabled={loading}
            />

            <label htmlFor="address">
              DELIVERY ADDRESS <span>REQUIRED</span>
            </label>

            <textarea
              id="address"
              rows="3"
              placeholder="Enter your complete delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              maxLength={200}
              required
              disabled={loading}
            />

            <label htmlFor="note">
              ORDER NOTE <span>OPTIONAL</span>
            </label>

            <textarea
              id="note"
              rows="3"
              placeholder="Additional delivery instructions..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={1000}
              disabled={loading}
            />

            {error && (
              <div
                role="alert"
                style={{
                  color: "#b42318",
                  background: "#fff1f0",
                  padding: "12px",
                  borderRadius: "8px",
                  marginTop: "12px",
                  fontSize: "14px",
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="luxury-cart-whatsapp"
              disabled={loading}
              style={{
                width: "100%",
                border: "none",
                cursor: loading ? "wait" : "pointer",
                opacity: loading ? 0.7 : 1,
              }}
            >
              <span>
                {loading
                  ? "Saving your order..."
                  : "Place Order & Continue to WhatsApp"}
              </span>

              <span>{loading ? "..." : "↗"}</span>
            </button>
          </form>

          <p className="luxury-cart-whatsapp-hint">
            Your order will first be saved securely.
            WhatsApp will then open with your order confirmation.
          </p>

          <div className="luxury-cart-trust">
            <span>✦</span>
            <p>Thank you for choosing Aromiq Perfumes.</p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Cart;
