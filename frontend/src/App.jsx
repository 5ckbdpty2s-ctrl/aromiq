
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Perfumes from "./pages/Perfumes";
import Cart from "./pages/Cart";
import About from "./pages/About";
import MyPerfumeLab from "./pages/MyPerfumeLab";
import AromiqCreations from "./pages/AromiqCreations";

import { STORE, chatLink } from "./config";

const CART_KEY = "aromiqCart";

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function App() {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Storage unavailable
    }
  }, [cart]);

  function addToCart(product, size = null) {
    const isStoreProduct = !size;

    const productType = isStoreProduct
      ? product.type || "StoreProduct"
      : "Perfume";

    const key = isStoreProduct
      ? `${productType}-${product.id}`
      : product.isCustom
        ? `Custom-${product.id}-${size.sizeMl}`
        : `Perfume-${product.id}-${size.sizeMl}`;

    const price = isStoreProduct
      ? Number(product.price)
      : Number(size.price);

    const stock = isStoreProduct
      ? Number(product.stock)
      : Number(size.stock);

    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.key === key
      );

      if (existing) {
        return currentCart.map((item) =>
          item.key === key
            ? {
                ...item,
                qty: Math.min(item.qty + 1, item.stock),
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          key,
          id: product.isCustom ? null : product.id,

          name: product.name,
          brand: product.brand,
          imageUrl: product.imageUrl,
          description: product.description || "",

          productType,
          sizeMl: isStoreProduct ? null : size.sizeMl,

          price,
          stock,
          qty: 1,

          isCustom: product.isCustom || false,

          gender: product.gender || "",
          personality: product.personality || "",
          intensity: product.intensity || "",

          selectedNotes: product.selectedNotes || null,

          // Custom perfume bottle information
          bottleId: product.bottleId || null,
          bottleName: product.bottleName || "",
          bottleImageUrl: product.bottleImageUrl || "",
        },
      ];
    });
  }

  function changeQty(key, change) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.key === key
          ? {
              ...item,
              qty: Math.max(
                1,
                Math.min(item.qty + change, item.stock)
              ),
            }
          : item
      )
    );
  }

  function removeItem(key) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.key !== key)
    );
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return (
    <>
      <Header
        title={STORE.name}
        tagline={STORE.tagline}
        cartCount={cartCount}
      />

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={<Home onAddToCart={addToCart} />}
          />

          <Route
            path="/perfumes"
            element={<Perfumes onAddToCart={addToCart} />}
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onChangeQty={changeQty}
                onRemove={removeItem}
                onClear={clearCart}
              />
            }
          />

          <Route path="/about" element={<About />} />

          <Route
            path="/my-perfume-lab"
            element={<MyPerfumeLab onAddToCart={addToCart} />}
          />

          <Route
            path="/aromiq-creations"
            element={<AromiqCreations />}
          />
        </Routes>
      </main>

      <Footer owner={STORE.name} />

      <a
        className="wa-float"
        href={chatLink()}
        target="_blank"
        rel="noreferrer"
      >
        Chat on WhatsApp
      </a>
    </>
  );
}

export default App;
