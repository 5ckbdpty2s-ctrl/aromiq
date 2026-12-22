
import { useEffect, useState } from "react";
import { API_HOST, imageSrc } from "../api";

/* =====================================
   CREATION CARD
===================================== */

const CreationCard = ({ creation }) => {
  const photos = Array.isArray(creation.imageUrls)
    ? creation.imageUrls.filter(Boolean)
    : [];

  // First uploaded photo stays fixed.
  const mainPhoto = photos[0];

  // Remaining photos appear in the gallery.
  const galleryPhotos = photos.slice(1);

  // Selected gallery photo.
  const [selectedGalleryPhoto, setSelectedGalleryPhoto] =
    useState(null);

  return (
    <div className="creation-item">

      {/* BOX 1: FIXED MAIN PHOTO */}
      <div className="creation-main-photo">
        {mainPhoto ? (
          <img
            src={imageSrc(mainPhoto)}
            alt={creation.name}
          />
        ) : (
          <div className="creation-no-image">
            AROMIQ
          </div>
        )}
      </div>

      {/* BOX 2: SWIPEABLE GALLERY */}
      {galleryPhotos.length > 0 && (
        <div className="creation-gallery-wrapper">

          <div className="creation-gallery">
            {galleryPhotos.map((photo, index) => (
              <button
                type="button"
                key={`${photo}-${index}`}
                className={`creation-thumbnail ${
                  selectedGalleryPhoto === index
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setSelectedGalleryPhoto(index)
                }
                aria-label={`Select photo ${index + 2}`}
                aria-pressed={selectedGalleryPhoto === index}
              >
                <img
                  src={imageSrc(photo)}
                  alt={`${creation.name} photo ${index + 2}`}
                  loading="lazy"
                  draggable="false"
                />
              </button>
            ))}
          </div>

        </div>
      )}

      {/* CREATION DETAILS */}
      <div className="creation-info">
        <h3>{creation.name}</h3>

        {creation.description && (
          <p>{creation.description}</p>
        )}
      </div>

    </div>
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
    async function loadCreations() {
      try {
        const response = await fetch(
          `${API_HOST}/api/creations`
        );

        if (!response.ok) {
          throw new Error(
            `Could not load creations. Server error: ${response.status}`
          );
        }

        const data = await response.json();

        setCreations(
          Array.isArray(data) ? data : []
        );

      } catch (err) {
        setError(
          err.message || "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    loadCreations();
  }, []);

  return (
    <section className="creations-page">

      {/* PAGE HEADING */}
      <div className="creations-heading">
        <span className="creations-eyebrow">
          THE ART OF AROMIQ
        </span>

        <h2>Aromiq Creations</h2>

        <p>
          Discover our special creations,
          thoughtfully presented by Aromiq Perfumes.
        </p>
      </div>

      {/* LOADING */}
      {loading && (
        <p className="creations-message">
          Loading creations...
        </p>
      )}

      {/* ERROR */}
      {!loading && error && (
        <p className="creations-message creations-error">
          {error}
        </p>
      )}

      {/* EMPTY */}
      {!loading && !error && creations.length === 0 && (
        <p className="creations-message">
          Our creations are coming soon.
          Stay connected with Aromiq.
        </p>
      )}

      {/* CREATIONS */}
      {!loading && !error && creations.length > 0 && (
        <div className="creations-grid">
          {creations.map((creation) => (
            <CreationCard
              key={creation.id}
              creation={creation}
            />
          ))}
        </div>
      )}

    </section>
  );
};

export default AromiqCreations;
