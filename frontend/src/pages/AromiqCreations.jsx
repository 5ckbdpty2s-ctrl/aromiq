
import { useEffect, useState } from "react";
import { API_HOST, imageSrc } from "../api";


/* =====================================
   CREATION CARD
===================================== */

const CreationCard = ({ creation, index }) => {
  const photos = Array.isArray(creation.imageUrls)
    ? creation.imageUrls.filter(Boolean)
    : [];

  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const selectedPhoto = photos[selectedPhotoIndex] || photos[0];

  return (
    <article
      className="aromiq-creation-card"
      style={{ "--card-index": index }}
    >
      {/* MAIN IMAGE */}
      <div className="aromiq-creation-visual">
        <div className="aromiq-creation-image-frame">
          {selectedPhoto ? (
            <img
              key={selectedPhoto}
              className="aromiq-creation-main-image"
              src={imageSrc(selectedPhoto)}
              alt={creation.name}
              loading="lazy"
              draggable="false"
            />
          ) : (
            <div className="aromiq-creation-no-image">
              <span>A</span>
              <small>AROMIQ PERFUMES</small>
            </div>
          )}
        </div>

        <div className="aromiq-creation-image-caption">
          <span>AROMIQ</span>
          <span>NO. {String(index + 1).padStart(2, "0")}</span>
        </div>
      </div>

      {/* THUMBNAIL GALLERY */}
      {photos.length > 1 && (
        <div className="aromiq-creation-gallery">
          <div className="aromiq-creation-gallery-heading">
            <span>EXPLORE THE DETAILS</span>
            <span>{photos.length} PHOTOS</span>
          </div>

          <div
            className="aromiq-creation-thumbnails"
            aria-label={`${creation.name} photos`}
          >
            {photos.map((photo, photoIndex) => (
              <button
                type="button"
                key={`${photo}-${photoIndex}`}
                className={`aromiq-creation-thumbnail ${
                  selectedPhotoIndex === photoIndex ? "active" : ""
                }`}
                onClick={() => setSelectedPhotoIndex(photoIndex)}
                aria-label={`Show photo ${photoIndex + 1}`}
                aria-pressed={selectedPhotoIndex === photoIndex}
              >
                <img
                  src={imageSrc(photo)}
                  alt={`${creation.name} view ${photoIndex + 1}`}
                  loading="lazy"
                  draggable="false"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* DETAILS */}
      <div className="aromiq-creation-details">
        <span className="aromiq-creation-brand">
          AROMIQ PERFUMES
        </span>

        <h3>{creation.name}</h3>

        <div className="aromiq-creation-divider">
          <span />
        </div>

        {creation.description ? (
          <p>{creation.description}</p>
        ) : (
          <p className="aromiq-creation-default-description">
            A creation presented with the signature touch of Aromiq.
          </p>
        )}
      </div>
    </article>
  );
};

/* =====================================
   AROMIQ CREATIONS PAGE
===================================== */

const AromiqCreations = () => {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCreations() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_HOST}/api/creations`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            `Could not load creations. Server error: ${response.status}`
          );
        }

        const data = await response.json();

        setCreations(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCreations();

    return () => controller.abort();
  }, []);

  return (
    <main className="aromiq-creations-page">

      {/* EDITORIAL HERO */}
      <section className="aromiq-creations-hero">
        <div className="aromiq-creations-hero-content">
          <span className="aromiq-creations-eyebrow">
            THE ART OF AROMIQ
          </span>

          <h1>
            Beyond Fragrance.
            <span> A Personal Creation.</span>
          </h1>

          <p>
            Discover the world of Aromiq Creations, where every detail
            reflects our passion for fragrance, individuality and elegance.
          </p>

          <div className="aromiq-creations-hero-bottom">
            <span className="aromiq-hero-line" />
            <span>DISCOVER OUR COLLECTION</span>
          </div>
        </div>

        <div className="aromiq-creations-hero-decoration">
          <div className="aromiq-hero-circle aromiq-hero-circle-one" />
          <div className="aromiq-hero-circle aromiq-hero-circle-two" />

          <div className="aromiq-hero-monogram">
            <span>A</span>
            <small>AROMIQ</small>
          </div>
        </div>

        <div className="aromiq-creations-hero-number">
          <span>01</span>
          <span>—</span>
          <span>COLLECTION</span>
        </div>
      </section>

      {/* COLLECTION INTRO */}
      <section className="aromiq-creations-intro">
        <div>
          <span className="aromiq-section-label">
            OUR CREATIONS
          </span>

          <h2>
            A collection of
            <span> distinctive moments.</span>
          </h2>
        </div>

        <p>
          Explore each creation through its details, presentation and
          unique character. Every piece has its own story.
        </p>
      </section>

      {/* LOADING */}
      {loading && (
        <div className="aromiq-creations-status">
          <span className="aromiq-loading-spinner" />
          <p>Discovering our creations...</p>
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div className="aromiq-creations-status aromiq-creations-error">
          <span>!</span>
          <p>{error}</p>
        </div>
      )}

      {/* EMPTY */}
      {!loading && !error && creations.length === 0 && (
        <div className="aromiq-creations-empty">
          <span className="aromiq-empty-monogram">A</span>
          <h3>Something beautiful is coming.</h3>
          <p>
            Our creations are being prepared. Stay connected with Aromiq.
          </p>
        </div>
      )}

      {/* CREATION GRID */}
      {!loading && !error && creations.length > 0 && (
        <section className="aromiq-creations-collection">
          <div className="aromiq-creations-grid">
            {creations.map((creation, index) => (
              <CreationCard
                key={creation.id}
                creation={creation}
                index={index}
              />
            ))}
          </div>
        </section>
      )}

      {/* FOOTER MESSAGE */}
      {!loading && !error && creations.length > 0 && (
        <section className="aromiq-creations-footer">
          <span>AROMIQ PERFUMES</span>
          <h2>
            Every creation
            <span> tells a story.</span>
          </h2>
          <p>Discover your own signature.</p>
        </section>
      )}

    </main>
  );
};

export default AromiqCreations;
