
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PerfumeCard from "../components/PerfumeCard";
import { getPerfumes } from "../api";
import { STORE } from "../config";


const Home = ({ onAddToCart }) => {
  const [featured, setFeatured] = useState([]);
  const [bestPerfumes, setBestPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPerfumes()
      .then((data) => {
        const perfumes = Array.isArray(data) ? data : [];

        const best = perfumes.filter(
          (p) => p.isBestInStore === true
        );

        setBestPerfumes(best.slice(0, 3));

        const bestIds = new Set(
          best.slice(0, 3).map((p) => p.id)
        );

        // Keep ALL other perfumes for the moving Featured section.
        const otherPerfumes = perfumes.filter(
          (p) => !bestIds.has(p.id)
        );

        setFeatured(otherPerfumes);
      })
      .catch((error) => {
        console.error("Could not load perfumes:", error);
        setBestPerfumes([]);
        setFeatured([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
  <section className="hero">
  <div className="hero-content">
    <span className="hero-eyebrow">
      
    </span>

    <h2>
      Discover Your
      <span> Signature Scent</span>
    </h2>

    

    <Link to="/perfumes" className="hero-btn">
      <span>Shop the Collection</span>
      <span className="hero-arrow">→</span>
    </Link>

    <div className="hero-bottom-text">
      ELEGANCE IN EVERY DROP
    </div>
  </div>

  <div className="hero-decoration hero-decoration-one"></div>
  <div className="hero-decoration hero-decoration-two"></div>
</section>

      <section className="home-lab">
        <div className="home-lab-inner">
          <div className="home-lab-text">
            <p className="home-lab-eyebrow">
              THE ART OF PERSONAL FRAGRANCE
            </p>

            <h2>
              Your Scent.<br />Your Signature.
            </h2>

            <div className="home-lab-divider" />

            <p className="home-lab-description">
              Discover the fragrance that feels like you.
              Explore your scent preferences, find your
              fragrance personality, and create a scent
              experience that is uniquely yours.
            </p>

            <Link to="/my-perfume-lab" className="home-lab-btn">
              <span>Discover My Perfume Lab</span>
              <span className="home-lab-arrow">→</span>
            </Link>

            <p className="home-lab-note">
              EXPLORE • DISCOVER • EXPRESS
            </p>
          </div>

          <div className="home-lab-decoration" aria-hidden="true">
            <div className="home-lab-orbit home-lab-orbit-one" />
            <div className="home-lab-orbit home-lab-orbit-two" />

            <div className="home-lab-bottle">
              <div className="home-lab-bottle-cap" />
              <div className="home-lab-bottle-neck" />

              <div className="home-lab-bottle-body">
                <span className="home-lab-bottle-brand">AROMIQ</span>
                <span className="home-lab-bottle-line" />
                <span className="home-lab-bottle-small">
                  YOUR SIGNATURE
                </span>
              </div>
            </div>

            <span className="home-lab-side-text">
              FIND YOUR SIGNATURE SCENT
            </span>
          </div>
        </div>
      </section>

      {!loading && bestPerfumes.length > 0 && (
        <section className="best-perfume-section">
          <div className="best-perfume-heading">
            <p className="eyebrow">OUR SPECIAL SELECTION</p>
            <h2 className="section-title">Best Sellers</h2>
            <p>Discover the three fragrances selected by Aromiq.</p>
          </div>

          <div className="grid best-sellers-grid">
            {bestPerfumes.map((perfume, index) => (
              <div className="best-perfume-card" key={perfume.id}>
                <div className="best-perfume-label">
                  ★ BEST SELLER {index + 1} ★
                </div>

                <PerfumeCard
                  perfume={perfume}
                  onAddToCart={onAddToCart}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {!loading && featured.length > 0 && (
        <section className="home-featured">
          <div className="featured-heading">
            <p className="featured-eyebrow">
              DISCOVER OUR COLLECTION
            </p>

            <h2 className="section-title">Featured Perfumes</h2>

            <p>
              Explore some of our carefully selected fragrances.
            </p>
          </div>

          <div className="featured-marquee">
            <div className="featured-track">

              {/* First group */}
              <div className="featured-marquee-group">
                {featured.map((perfume) => (
                  <div
                    className="featured-marquee-card"
                    key={`first-${perfume.id}`}
                  >
                    <PerfumeCard
                      perfume={perfume}
                      onAddToCart={onAddToCart}
                    />
                  </div>
                ))}
              </div>

              {/* Duplicate group for seamless animation */}
              <div className="featured-marquee-group" aria-hidden="true">
                {featured.map((perfume) => (
                  <div
                    className="featured-marquee-card"
                    key={`second-${perfume.id}`}
                  >
                    <PerfumeCard
                      perfume={perfume}
                      onAddToCart={onAddToCart}
                    />
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>
      )}

      {loading && (
        <p className="loading-text">
          Loading our fragrances...
        </p>
      )}
    </>
  );
};

export default Home;
