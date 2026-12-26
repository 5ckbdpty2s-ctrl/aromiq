
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PerfumeCard from "../components/PerfumeCard";
import { getPerfumes } from "../api";
import { STORE } from "../config";

const Home = ({ onAddToCart }) => {
  const [featured, setFeatured] = useState([]);
  const [bestPerfumes, setBestPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;

    getPerfumes()
      .then((data) => {
        if (!mounted) return;

        const perfumes = Array.isArray(data) ? data : [];
        const best = perfumes.filter((p) => p.isBestInStore === true);
        const selectedBest = best.slice(0, 3);

        const bestIds = new Set(selectedBest.map((p) => p.id));

        setBestPerfumes(selectedBest);
        setFeatured(
          perfumes.filter((p) => !bestIds.has(p.id))
        );
      })
      .catch((err) => {
        console.error("Could not load perfumes:", err);

        if (mounted) {
          setError(true);
          setBestPerfumes([]);
          setFeatured([]);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main className="luxury-home">

      {/* HERO */}
      <section className="luxury-hero">
        <div className="luxury-hero-overlay" />

        <div className="luxury-hero-content">
          <span className="luxury-eyebrow">
            {STORE.name} <span>·</span> THE ART OF FRAGRANCE
          </span>

          <div className="luxury-gold-line" />

          <h1>
            A fragrance
            <br />
            <em>that defines you.</em>
          </h1>

          <p>
            Discover exceptional scents that leave
            a lasting impression. Find the fragrance
            that becomes part of your identity.
          </p>

          <div className="luxury-hero-actions">
            <Link to="/perfumes" className="luxury-primary-btn">
              Explore Collection <span>↗</span>
            </Link>

            <Link to="/about" className="luxury-text-link">
              Discover Aromiq
            </Link>
          </div>

          <div className="luxury-hero-bottom">
            <span>01 — DISCOVER</span>
            <span>02 — EXPERIENCE</span>
            <span>03 — REMEMBER</span>
          </div>
        </div>

        <div className="luxury-hero-side">
          <span>AROMIQ PERFUMES</span>
        </div>

        <div className="luxury-hero-scroll">
          <span>SCROLL TO DISCOVER</span>
          <i />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="luxury-intro">
        <span className="luxury-section-label">
          WELCOME TO {STORE.name.toUpperCase()}
        </span>

        <h2>
          More than a fragrance.
          <br />
          <em>A personal statement.</em>
        </h2>

        <p>
          Every fragrance tells a story. Explore our collection
          and discover scents selected to express your style,
          personality and individuality.
        </p>

        <div className="luxury-intro-decoration">✦</div>
      </section>

      {/* PERFUME LAB */}
      <section className="luxury-lab-section">
        <div className="luxury-lab-copy">
          <span className="luxury-section-label">
            THE ART OF PERSONAL FRAGRANCE
          </span>

          <h2>
            Your scent.
            <br />
            <em>Your signature.</em>
          </h2>

          <div className="luxury-small-line" />

          <p>
            Not sure which fragrance represents you?
            Discover your fragrance personality, explore
            your preferences and find a scent that feels
            uniquely yours.
          </p>

          <Link to="/my-perfume-lab" className="luxury-primary-btn">
            Enter My Perfume Lab <span>↗</span>
          </Link>

          <span className="luxury-lab-footer">
            EXPLORE · DISCOVER · EXPRESS
          </span>
        </div>

        <div className="luxury-lab-visual">
          <div className="luxury-lab-circle luxury-circle-one" />
          <div className="luxury-lab-circle luxury-circle-two" />

          <div className="luxury-lab-bottle">
            <div className="luxury-bottle-cap" />
            <div className="luxury-bottle-neck" />

            <div className="luxury-bottle-body">
              <span>AROMIQ</span>
              <i />
              <small>YOUR SIGNATURE</small>
            </div>
          </div>

          <span className="luxury-lab-vertical">
            FIND YOUR SIGNATURE SCENT
          </span>
        </div>
      </section>

      {/* BEST SELLERS */}
      {!loading && bestPerfumes.length > 0 && (
        <section className="luxury-best-section">
          <div className="luxury-section-heading">
            <span className="luxury-section-label">
              THE AROMIQ SELECTION
            </span>

            <h2>Best Sellers</h2>

            <p>
              Three exceptional fragrances worth discovering.
            </p>

            <div className="luxury-heading-line" />
          </div>

          <div className="luxury-best-grid">
            {bestPerfumes.map((perfume, index) => (
              <div
                className="luxury-best-card"
                key={perfume.id}
                style={{ "--card-index": index }}
              >
                <div className="luxury-best-number">
                  0{index + 1}
                </div>

                <div className="luxury-best-label">
                  ✦ AROMIQ SELECTION
                </div>

                <PerfumeCard
                  perfume={perfume}
                  onAddToCart={onAddToCart}
                />
              </div>
            ))}
          </div>

          <div className="luxury-section-bottom">
            <Link to="/perfumes" className="luxury-outline-btn">
              View All Perfumes <span>→</span>
            </Link>
          </div>
        </section>
      )}

      {/* COLLECTION */}
      {!loading && featured.length > 0 && (
        <section className="luxury-featured-section">
          <div className="luxury-featured-heading">
            <div>
              <span className="luxury-section-label">
                FIND YOUR NEXT FAVORITE
              </span>

              <h2>Discover the Collection</h2>

              <p>
                Explore fragrances selected for every mood and moment.
              </p>
            </div>

            <Link to="/perfumes" className="luxury-text-link">
              Explore All <span>↗</span>
            </Link>
          </div>

          <div className="luxury-featured-grid">
            {featured.slice(0, 6).map((perfume, index) => (
              <div
                className="luxury-featured-card"
                key={perfume.id}
                style={{ "--card-index": index }}
              >
                <PerfumeCard
                  perfume={perfume}
                  onAddToCart={onAddToCart}
                />
              </div>
            ))}
          </div>

          <div className="luxury-featured-bottom">
            <span>THE ART OF LEAVING AN IMPRESSION</span>
          </div>
        </section>
      )}

      {/* LOADING */}
      {loading && (
        <div className="luxury-loading">
          <span>✦</span>
          <p>Discovering our fragrances...</p>
        </div>
      )}

      {/* EMPTY / ERROR */}
      {!loading && featured.length === 0 && bestPerfumes.length === 0 && (
        <div className="luxury-empty">
          <span>✦</span>
          <h2>{error ? "Something went wrong." : "Our collection is being prepared."}</h2>
          <p>
            {error
              ? "We couldn't load our fragrances. Please try again later."
              : "Please visit us again soon to discover our fragrances."}
          </p>

          {error && (
            <button
              className="luxury-outline-btn"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          )}
        </div>
      )}

      {/* FINAL CALL TO ACTION */}
      <section className="luxury-final-banner">
        <span className="luxury-section-label">
          YOUR NEXT SIGNATURE STARTS HERE
        </span>

        <h2>
          Find the scent
          <br />
          <em>they remember.</em>
        </h2>

        <Link to="/perfumes" className="luxury-primary-btn">
          Shop Aromiq <span>↗</span>
        </Link>
      </section>

    </main>
  );
};

export default Home;
