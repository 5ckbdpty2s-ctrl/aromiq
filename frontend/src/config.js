// Store settings: change them here and the whole website updates.
export const STORE = {
  name: "Aromiq",
  tagline: "Scents that speak for you",
  whatsapp: "96181825095",
};

// 120 -> "$120"   59.97 -> "$59.97"
export function money(amount) {
  return Number.isInteger(amount)
    ? `$${amount}`
    : `$${amount.toFixed(2)}`;
}

// Builds the WhatsApp link with the complete order.
export function orderLink(cart, customer = "", note = "") {
  const lines = [];

  cart.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.name} (${item.brand})`,
      `   Bottle: ${item.sizeMl} ml`,
      `   Price: ${money(item.price)} x ${item.qty} = ${money(
        item.price * item.qty
      )}`
    );

    // Extra details for custom signature perfumes.
    if (item.isCustom) {
      lines.push(
        "",
        "   MY SIGNATURE PERFUME",
        `   For: ${item.gender || "Not specified"}`,
        `   Personality: ${item.personality || "Not specified"}`,
        `   Intensity: ${item.intensity || "Not specified"}`,
        "",
        "   Selected Notes:"
      );

      const roles = [
        { name: "Top", notes: item.selectedNotes?.Top || [] },
        { name: "Middle", notes: item.selectedNotes?.Middle || [] },
        { name: "Base", notes: item.selectedNotes?.Base || [] },
      ];

      let noteNumber = 1;

      roles.forEach((role) => {
        role.notes.forEach((perfumeNote) => {
          const noteName =
            typeof perfumeNote === "string"
              ? perfumeNote
              : perfumeNote.name;

          lines.push(`   ${noteNumber}. ${noteName} — ${role.name}`);
          noteNumber++;
        });
      });
    }

    lines.push("");
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  let text = `Hello ${STORE.name}! I would like to place an order:\n\n${lines.join(
    "\n"
  )}\nTotal: ${money(total)}`;

  if (customer.trim()) {
    text += `\n\nCustomer name: ${customer.trim()}`;
  }

  if (note.trim()) {
    text += `\nDelivery note: ${note.trim()}`;
  }

  text += "\n\nPlease confirm my order. Thank you!";

  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;
}

// Opens a plain chat with the store.
export function chatLink() {
  const text = `Hello ${STORE.name}, I have a question.`;
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;
}