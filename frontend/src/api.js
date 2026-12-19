// The website only READS data from the ASP.NET API.
// Adding, editing and deleting perfumes is done in the backend owner page:
//   http://localhost:5000/admin
export const API_HOST = "http://localhost:5000";
const API_URL = `${API_HOST}/api/perfumes`;

// Turns "/images/x.svg" or "/uploads/x.jpg" into a full URL the browser can load.
// A full https:// link is used as it is.
export function imageSrc(url) {
  if (!url) return "";

  if (url.startsWith("http")) return url;

  return `http://localhost:5000${url.startsWith("/") ? "" : "/"}${url}`;
}

export function getPerfumes() {
  return fetch(API_URL).then((res) => {
    if (!res.ok) throw new Error("Failed to load perfumes");
    return res.json();
  });
}
