
import { useEffect, useMemo, useState } from "react";
import "./MyPerfumeLab.css";

const API_BASE = "http://localhost:5000";

const personalities = [
  { name: "Sweet", description: "Delicious, soft and addictive", emoji: "🍦" },
  { name: "Warm", description: "Comforting, rich and cozy", emoji: "🔥" },
  { name: "Woody", description: "Deep, earthy and sophisticated", emoji: "🌳" },
  { name: "Floral", description: "Elegant, delicate and romantic", emoji: "🌸" },
  { name: "Fresh", description: "Clean, bright and refreshing", emoji: "🍃" },
  { name: "Fruity", description: "Juicy, vibrant and playful", emoji: "🍓" },
  { name: "Musk", description: "Smooth, sensual and intimate", emoji: "✨" },
];

const noteLibrary = {
  Top: [
    { name: "Bergamot", personality: ["Fresh", "Woody"] },
    { name: "Tangerine", personality: ["Fresh", "Fruity"] },
    { name: "Mandarine", personality: ["Fresh", "Fruity"] },
    { name: "Citrus", personality: ["Fresh"] },
    { name: "Lemongrass", personality: ["Fresh"] },
    { name: "Apple", personality: ["Fruity", "Fresh"] },
    { name: "Pineapple", personality: ["Fruity", "Fresh"] },
    { name: "Mango", personality: ["Fruity", "Sweet"] },
    { name: "Peach", personality: ["Fruity", "Sweet"] },
    { name: "Blackberry", personality: ["Fruity", "Sweet"] },
    { name: "Black Berry", personality: ["Fruity", "Sweet"] },
    { name: "Black Currant", personality: ["Fruity", "Fresh"] },
    { name: "Cherry", personality: ["Fruity", "Sweet"] },
    { name: "Lychee", personality: ["Fruity", "Sweet"] },
    { name: "Strawberry", personality: ["Fruity", "Sweet"] },
    { name: "Bubble", personality: ["Sweet", "Fruity"] },
    { name: "Green Tea", personality: ["Fresh"] },
    { name: "White Tea", personality: ["Fresh", "Musk"] },
    { name: "Wintergreen", personality: ["Fresh"] },
    { name: "Tea Tree", personality: ["Fresh", "Woody"] },
    { name: "Olive", personality: ["Woody", "Fresh"] },
    { name: "Cypress", personality: ["Woody", "Fresh"] },
  ],

  Middle: [
    { name: "Tuberose", personality: ["Floral", "Sweet"] },
    { name: "Lavender", personality: ["Floral", "Fresh"] },
    { name: "White Flower", personality: ["Floral", "Fresh"] },
    { name: "Jasmine", personality: ["Floral", "Sweet"] },
    { name: "Geranium", personality: ["Floral", "Fresh"] },
    { name: "Lily Flower", personality: ["Floral"] },
    { name: "Rose Wardie", personality: ["Floral", "Sweet"] },
    { name: "Rose", personality: ["Floral", "Sweet"] },
    { name: "Magnolia", personality: ["Floral", "Fresh"] },
    { name: "Osmanthus", personality: ["Floral", "Fruity"] },
    { name: "Neroli", personality: ["Floral", "Fresh"] },
    { name: "Ylang Ylang", personality: ["Floral", "Sweet"] },
    { name: "Cinnamon", personality: ["Warm", "Sweet"] },
    { name: "Clove", personality: ["Warm", "Woody"] },
    { name: "Chamomile", personality: ["Floral", "Fresh"] },
    { name: "Peach Honey", personality: ["Fruity", "Sweet"] },
    { name: "Coconut", personality: ["Sweet", "Warm"] },
    { name: "Sweet Honey", personality: ["Sweet", "Warm"] },
    { name: "Cotton Candy", personality: ["Sweet"] },
    { name: "Coconut Vanilla", personality: ["Sweet", "Warm"] },
  ],

  Base: [
    { name: "Vanilla", personality: ["Sweet", "Warm"] },
    { name: "Bakhour", personality: ["Warm", "Woody"] },
    { name: "Oud Wood", personality: ["Woody", "Warm"] },
    { name: "Rose Wood", personality: ["Woody", "Floral"] },
    { name: "White Musk", personality: ["Musk", "Fresh"] },
    { name: "Sandal Wood", personality: ["Woody", "Warm"] },
    { name: "Amber", personality: ["Warm", "Sweet"] },
    { name: "Star Musk", personality: ["Musk", "Warm"] },
    { name: "Black Amber", personality: ["Warm", "Woody"] },
    { name: "Jeans", personality: ["Fresh", "Woody"] },
    { name: "Tobacco Ebony", personality: ["Woody", "Warm"] },
    { name: "Amber Rum", personality: ["Warm", "Sweet"] },
    { name: "Leather", personality: ["Woody", "Warm"] },
    { name: "Bitter Coffee", personality: ["Warm", "Woody"] },
    { name: "Cedarwood", personality: ["Woody"] },
    { name: "Frankincense", personality: ["Woody", "Warm"] },
    { name: "Vetiver", personality: ["Woody", "Fresh"] },
  ],
};

const requirements = {
  Top: 1,
  Middle: 3,
  Base: 2,
};

const intensityOptions = [
  {
    name: "Soft",
    description: "A gentle scent, close to the skin.",
  },
  {
    name: "Balanced",
    description: "Noticeable, elegant and well-balanced.",
  },
  {
    name: "Intense",
    description: "Bold, powerful and makes a statement.",
  },
];

function createPerfumeImage(name, personality, gender) {
  const safeName = (name || "AROMIQ")
    .replace(/[<>&"']/g, "")
    .slice(0, 24);

  const safePersonality = (personality || "Signature")
    .replace(/[<>&"']/g, "");

  const safeGender = (gender || "Unisex")
    .replace(/[<>&"']/g, "");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="500" height="600" viewBox="0 0 500 600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8eee9"/>
          <stop offset="100%" stop-color="#e8d9dc"/>
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity=".9"/>
          <stop offset="100%" stop-color="#d7c5ca" stop-opacity=".8"/>
        </linearGradient>
      </defs>

      <rect width="500" height="600" fill="url(#bg)"/>
      <ellipse cx="250" cy="500" rx="135" ry="22" fill="#b6a2a5" opacity=".3"/>
      <rect x="215" y="105" width="70" height="55" rx="8" fill="#9c7a72"/>
      <rect x="225" y="78" width="50" height="35" rx="5" fill="#c7a990"/>
      <rect x="135" y="155" width="230" height="335" rx="48" fill="url(#glass)" stroke="#fff" stroke-width="5"/>
      <rect x="150" y="170" width="200" height="300" rx="38" fill="#ffffff" opacity=".22"/>
      <path d="M165 180 Q190 165 195 185 L195 445" fill="none" stroke="#fff" stroke-width="10" opacity=".55"/>
      <rect x="155" y="285" width="190" height="115" rx="4" fill="#fff" opacity=".88"/>
      <text x="250" y="320" text-anchor="middle" font-family="Georgia,serif" font-size="15" letter-spacing="4" fill="#85536a">AROMIQ</text>
      <text x="250" y="350" text-anchor="middle" font-family="Georgia,serif" font-size="19" fill="#29232a">${safeName}</text>
      <text x="250" y="375" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" letter-spacing="2" fill="#8b7880">${safePersonality.toUpperCase()}</text>
      <text x="250" y="550" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" letter-spacing="3" fill="#765d65">${safeGender.toUpperCase()} · AROMIQ</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getBottleImageUrl(imageUrl) {
  if (!imageUrl) return "";

  if (
    imageUrl.startsWith("http://") ||
    imageUrl.startsWith("https://") ||
    imageUrl.startsWith("data:")
  ) {
    return imageUrl;
  }

  return `${API_BASE}${imageUrl.startsWith("/") ? "" : "/"}${imageUrl}`;
}

export default function MyPerfumeLab({ onAddToCart }) {
  const [gender, setGender] = useState("");
  const [personality, setPersonality] = useState("");

  const [selectedNotes, setSelectedNotes] = useState({
    Top: [],
    Middle: [],
    Base: [],
  });

  const [intensity, setIntensity] = useState("");
  const [perfumeName, setPerfumeName] = useState("");
  const [size, setSize] = useState(50);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  // Bottle selection
  const [bottles, setBottles] = useState([]);
  const [selectedBottleId, setSelectedBottleId] = useState("");
  const [bottlesLoading, setBottlesLoading] = useState(true);
  const [bottleError, setBottleError] = useState("");

  useEffect(() => {
    async function loadBottles() {
      try {
        setBottlesLoading(true);
        setBottleError("");

        const response = await fetch(`${API_BASE}/api/bottles`);

        if (!response.ok) {
          throw new Error("Could not load bottles.");
        }

        const data = await response.json();
        const availableBottles = Array.isArray(data) ? data : [];

        setBottles(availableBottles);

        if (availableBottles.length > 0) {
          setSelectedBottleId(String(availableBottles[0].id));
        }
      } catch (err) {
        console.error("Bottle loading error:", err);
        setBottleError(
          "Unable to load bottles. Please make sure your backend is running."
        );
      } finally {
        setBottlesLoading(false);
      }
    }

    loadBottles();
  }, []);

  const selectedBottle = bottles.find(
    (bottle) => String(bottle.id) === String(selectedBottleId)
  );

  const selectedCount =
    selectedNotes.Top.length +
    selectedNotes.Middle.length +
    selectedNotes.Base.length;

  const allNotesSelected =
    selectedNotes.Top.length === 1 &&
    selectedNotes.Middle.length === 3 &&
    selectedNotes.Base.length === 2;

  const visibleNotes = useMemo(() => {
    if (!personality) return noteLibrary;

    const filtered = {};

    Object.keys(noteLibrary).forEach((category) => {
      filtered[category] = noteLibrary[category].filter((note) =>
        note.personality.includes(personality)
      );

      if (filtered[category].length < requirements[category]) {
        filtered[category] = noteLibrary[category];
      }
    });

    return filtered;
  }, [personality]);

  function toggleNote(category, noteName) {
    setError("");
    setRevealed(false);
    setAdded(false);

    setSelectedNotes((current) => {
      const existing = current[category];

      if (existing.includes(noteName)) {
        return {
          ...current,
          [category]: existing.filter((name) => name !== noteName),
        };
      }

      if (existing.length >= requirements[category]) {
        return current;
      }

      return {
        ...current,
        [category]: [...existing, noteName],
      };
    });
  }

  function resetNotes() {
    setSelectedNotes({
      Top: [],
      Middle: [],
      Base: [],
    });

    setRevealed(false);
    setAdded(false);
    setError("");
  }

  function revealPerfume() {
    if (!gender || !personality || !intensity || !perfumeName.trim()) {
      setError("Please complete all the steps and name your perfume.");
      return;
    }

    if (!allNotesSelected) {
      setError("Please select exactly 1 top, 3 middle and 2 base notes.");
      return;
    }

    setError("");
    setRevealed(true);
    setAdded(false);
  }

  function handleAddToCart() {
    if (!onAddToCart) {
      setError("The shopping cart connection is missing. Please check App.jsx.");
      return;
    }

    if (!selectedBottle) {
      setError("Please choose a bottle before adding your perfume to the cart.");
      return;
    }

    const price = size === 50 ? 20 : 35;
    const imageUrl = createPerfumeImage(perfumeName, personality, gender);

    const customPerfume = {
      id: `custom-${Date.now()}`,
      name: perfumeName.trim(),
      brand: "AROMIQ PERFUMES",
      imageUrl,
      isCustom: true,
      gender,
      personality,
      intensity,

      selectedNotes: {
        Top: [...selectedNotes.Top],
        Middle: [...selectedNotes.Middle],
        Base: [...selectedNotes.Base],
      },

      bottleId: selectedBottle.id,
      bottleName: selectedBottle.name,
      bottleImageUrl: selectedBottle.imageUrl,

      description: `${gender} | ${personality} | ${intensity}`,
    };

    onAddToCart(customPerfume, {
      sizeMl: size,
      price,
      stock: 99,
    });

    setAdded(true);
    setError("");
  }

  const numberedNotes = [
    ...selectedNotes.Top.map((note) => ({
      name: note,
      category: "Top",
    })),
    ...selectedNotes.Middle.map((note) => ({
      name: note,
      category: "Middle",
    })),
    ...selectedNotes.Base.map((note) => ({
      name: note,
      category: "Base",
    })),
  ];

  return (
    <div className="lab-page">
      <section className="lab-hero">
        <span className="lab-eyebrow">AROMIQ PERFUMES</span>

        <h1>Create Your Signature Perfume</h1>

        <p>
          Your scent. Your personality. Your creation.
          <br />
          Design a fragrance that belongs only to you.
        </p>

        <a href="#lab-builder" className="lab-start-button">
          START CREATING <span>↓</span>
        </a>
      </section>

      <main className="lab-builder" id="lab-builder">
        <div className="lab-progress">
          <span>YOUR PERFUME JOURNEY</span>
          <strong>{selectedCount}/6 NOTES SELECTED</strong>
        </div>

        <div className="lab-progress-track">
          <div
            className="lab-progress-fill"
            style={{ width: `${(selectedCount / 6) * 100}%` }}
          />
        </div>

        {/* STEP 1 */}
        <section className="lab-step">
          <div className="lab-step-heading">
            <span>01</span>
            <div>
              <h2>Who is this fragrance for?</h2>
              <p>Choose the identity of your signature scent.</p>
            </div>
          </div>

          <div className="lab-choice-grid gender-grid">
            {[
              { value: "For Her", tagline: "Elegant", symbol: "♀" },
              { value: "For Him", tagline: "Powerful", symbol: "♂" },
              { value: "Unisex", tagline: "Beyond Limits", symbol: "∞" },
            ].map((item) => (
              <button
                type="button"
                key={item.value}
                className={`lab-choice-card ${
                  gender === item.value ? "selected" : ""
                }`}
                onClick={() => {
                  setGender(item.value);
                  setRevealed(false);
                  setAdded(false);
                }}
              >
                <span className="lab-choice-symbol">{item.symbol}</span>
                <strong>{item.value}</strong>
                <small>{item.tagline}</small>
              </button>
            ))}
          </div>
        </section>

        {/* STEP 2 */}
        <section className="lab-step">
          <div className="lab-step-heading">
            <span>02</span>
            <div>
              <h2>Choose your personality</h2>
              <p>What should your fragrance feel like?</p>
            </div>
          </div>

          <div className="lab-choice-grid personality-grid">
            {personalities.map((item) => (
              <button
                type="button"
                key={item.name}
                className={`lab-personality-card ${
                  personality === item.name ? "selected" : ""
                }`}
                onClick={() => {
                  setPersonality(item.name);
                  resetNotes();
                }}
              >
                <span>{item.emoji}</span>
                <strong>{item.name}</strong>
                <small>{item.description}</small>
              </button>
            ))}
          </div>
        </section>

        {/* STEP 3 */}
        <section className="lab-step">
          <div className="lab-step-heading">
            <span>03</span>
            <div>
              <h2>Build your fragrance</h2>
              <p>
                Explore the notes and create your perfect combination.
                Choose exactly six notes.
              </p>
            </div>
          </div>

          <div className="lab-note-summary">
            {[
              { category: "Top", count: "1 note", description: "First impression" },
              { category: "Middle", count: "3 notes", description: "The heart" },
              { category: "Base", count: "2 notes", description: "Lasting impression" },
            ].map((item) => (
              <div className="lab-note-summary-item" key={item.category}>
                <strong>{item.category}</strong>
                <span>
                  {selectedNotes[item.category].length}/
                  {requirements[item.category]}
                </span>
                <small>{item.description}</small>
              </div>
            ))}
          </div>

          {!personality ? (
            <p className="lab-hint">
              Choose your fragrance personality first to explore its notes.
            </p>
          ) : (
            <div className="lab-note-categories">
              {["Top", "Middle", "Base"].map((category) => (
                <div className="lab-note-category" key={category}>
                  <div className="lab-note-category-heading">
                    <div>
                      <h3>{category} Notes</h3>
                      <p>
                        {category === "Top"
                          ? "The first impression of your fragrance."
                          : category === "Middle"
                            ? "The heart and character of your fragrance."
                            : "The deep notes that stay with you."}
                      </p>
                    </div>

                    <strong>
                      {selectedNotes[category].length}/
                      {requirements[category]}
                    </strong>
                  </div>

                  <div className="lab-note-grid">
                    {visibleNotes[category].map((note) => {
                      const selected = selectedNotes[category].includes(note.name);
                      const full =
                        selectedNotes[category].length >= requirements[category];

                      return (
                        <button
                          type="button"
                          key={note.name}
                          className={`lab-note-chip ${
                            selected ? "selected" : ""
                          }`}
                          disabled={!selected && full}
                          onClick={() => toggleNote(category, note.name)}
                        >
                          <span>{selected ? "✓" : "+"}</span>
                          {note.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* STEP 4 */}
        <section className="lab-step">
          <div className="lab-step-heading">
            <span>04</span>
            <div>
              <h2>Choose your intensity</h2>
              <p>How do you want your fragrance to express itself?</p>
            </div>
          </div>

          <div className="lab-choice-grid intensity-grid">
            {intensityOptions.map((item) => (
              <button
                type="button"
                key={item.name}
                className={`lab-intensity-card ${
                  intensity === item.name ? "selected" : ""
                }`}
                onClick={() => {
                  setIntensity(item.name);
                  setRevealed(false);
                  setAdded(false);
                }}
              >
                <strong>{item.name}</strong>
                <p>{item.description}</p>
                <span>
                  {item.name === "Soft"
                    ? "●"
                    : item.name === "Balanced"
                      ? "● ●"
                      : "● ● ●"}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* STEP 5 */}
        <section className="lab-step">
          <div className="lab-step-heading">
            <span>05</span>
            <div>
              <h2>Name your perfume</h2>
              <p>Every signature fragrance deserves a name.</p>
            </div>
          </div>

          <label className="lab-name-label" htmlFor="perfume-name">
            YOUR PERFUME NAME
          </label>

          <input
            id="perfume-name"
            className="lab-name-input"
            type="text"
            maxLength={35}
            placeholder="e.g. Midnight Elegance"
            value={perfumeName}
            onChange={(event) => {
              setPerfumeName(event.target.value);
              setRevealed(false);
              setAdded(false);
            }}
          />
        </section>

        {error && <div className="lab-error">{error}</div>}

        <button
          type="button"
          className="lab-reveal-button"
          onClick={revealPerfume}
        >
          REVEAL MY SIGNATURE PERFUME
          <span>✦</span>
        </button>

        {/* REVEAL */}
        {revealed && (
          <section className="lab-reveal">
            <div className="lab-reveal-heading">
              <span>YOUR CREATION IS READY</span>
              <h2>{perfumeName.trim()}</h2>
              <p>A one-of-a-kind fragrance, created by you.</p>
            </div>

            <div className="lab-reveal-content">
              <div className="lab-bottle-preview">
                {selectedBottle ? (
                  <>
                    <img
                      src={getBottleImageUrl(selectedBottle.imageUrl)}
                      alt={selectedBottle.name}
                    />
                    <div className="lab-preview-bottle-name">
                      {selectedBottle.name}
                    </div>
                  </>
                ) : (
                  <img
                    src={createPerfumeImage(perfumeName, personality, gender)}
                    alt={`${perfumeName} custom perfume`}
                  />
                )}
              </div>

              <div className="lab-reveal-details">
                <span className="lab-reveal-label">
                  YOUR FRAGRANCE PROFILE
                </span>

                <h3>{gender} · {personality}</h3>

                <p className="lab-intensity-result">
                  Intensity: <strong>{intensity}</strong>
                </p>

                <h4>YOUR SIX SELECTED NOTES</h4>

                {numberedNotes.map((note, index) => (
                  <div
                    className="lab-reveal-note"
                    key={`${note.category}-${note.name}`}
                  >
                    <span>{index + 1}</span>
                    {note.name} — {note.category}
                  </div>
                ))}
              </div>
            </div>

            {/* STEP 6: BOTTLE */}
            <div className="lab-bottle-selection">
              <div className="lab-bottle-selection-heading">
                <span>06</span>
                <div>
                  <h3>Choose your bottle</h3>
                  <p>
                    Select the bottle that will hold your signature fragrance.
                  </p>
                </div>
              </div>

              {bottlesLoading ? (
                <p className="lab-bottle-message">
                  Loading available bottles...
                </p>
              ) : bottleError ? (
                <p className="lab-bottle-error">{bottleError}</p>
              ) : bottles.length === 0 ? (
                <p className="lab-bottle-message">
                  No bottles are available yet. Please add bottles from the admin page.
                </p>
              ) : (
                <div className="lab-bottle-grid">
                  {bottles.map((bottle) => (
                    <button
                      type="button"
                      key={bottle.id}
                      className={`lab-bottle-card ${
                        String(selectedBottleId) === String(bottle.id)
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => {
                        setSelectedBottleId(String(bottle.id));
                        setAdded(false);
                        setError("");
                      }}
                    >
                      <div className="lab-bottle-card-image">
                        <img
                          src={getBottleImageUrl(bottle.imageUrl)}
                          alt={bottle.name}
                          loading="lazy"
                        />
                      </div>

                      <strong>{bottle.name}</strong>

                      <span>
                        {String(selectedBottleId) === String(bottle.id)
                          ? "✓ SELECTED"
                          : "SELECT BOTTLE"}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {selectedBottle && (
                <p className="lab-selected-bottle">
                  Selected bottle: <strong>{selectedBottle.name}</strong>
                </p>
              )}
            </div>

            {/* SIZE */}
            <div className="lab-size-section">
              <h3>Choose your perfume size</h3>

              <div className="lab-size-grid">
                {[
                  { ml: 50, price: 20 },
                  { ml: 100, price: 35 },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.ml}
                    className={`lab-size-card ${
                      size === item.ml ? "selected" : ""
                    }`}
                    onClick={() => {
                      setSize(item.ml);
                      setAdded(false);
                    }}
                  >
                    <strong>{item.ml} ML</strong>
                    <span>${item.price}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="lab-cart-button"
                onClick={handleAddToCart}
                disabled={!selectedBottle || bottlesLoading}
              >
                ADD YOUR PERFUME TO CART — ${size === 50 ? 20 : 35}
              </button>

              {added && (
                <p className="lab-success">
                  ✓ Your custom perfume and selected bottle have been added to your cart!
                </p>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
