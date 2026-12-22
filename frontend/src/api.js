export const API_HOST = "http://localhost:5000";

const API_URL = `${API_HOST}/api/perfumes`;
const STORE_PRODUCTS_URL = `${API_HOST}/api/storeproducts`;

export function imageSrc(url) {
  if (!url) return "";

  if (url.startsWith("http")) return url;

  return `${API_HOST}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function getPerfumes() {
  return fetch(API_URL).then((res) => {
    if (!res.ok) {
      throw new Error("Failed to load perfumes");
    }

    return res.json();
  });
}

// Retrieve ALL deodorants and perfume sprays.
export function getStoreProducts() {
  return fetch(STORE_PRODUCTS_URL).then((res) => {
    if (!res.ok) {
      throw new Error("Failed to load store products");
    }

    return res.json();
  });
}