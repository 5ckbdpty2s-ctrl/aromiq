
import { STORE, chatLink } from "../config";
import "./About.css";

const About = () => {
  return (
    <section className="about-page">

      {/* Premium About Section */}
      <div className="about-intro">
        <span className="about-eyebrow">
          THE AROMIQ EXPERIENCE
        </span>

        <h2>
          Discover the Art of
          <span> Fragrance</span>
        </h2>

        <div className="about-divider"></div>

        <p className="about-text">
          Welcome to <strong>{STORE.name}</strong>, where every fragrance tells
          a story. Explore a collection of captivating scents available in
          different sizes, whether you're discovering a new favorite or
          choosing a signature fragrance to make your own.
        </p>

        <div className="about-highlight">
          <span>Find your scent.</span>
          <span>Express your identity.</span>
          <span>Make every moment unforgettable.</span>
        </div>
      </div>

      {/* WhatsApp Contact Section */}
      <div className="contact-box">
        <h3>Order or ask us anything</h3>

        <p>
          Add perfumes to your cart and send your order on WhatsApp, or message
          us directly.
        </p>

        <a
          className="btn btn-whatsapp"
          href={chatLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Chat on WhatsApp
        </a>
      </div>

      {/* Social Media Section */}
      <div className="socials-section">
        <span className="about-eyebrow">STAY CONNECTED</span>

        <h2 className="section-title">Visit Our Socials</h2>

        <p className="socials-description">
          Follow Aromiq Perfumes for our latest fragrances, new arrivals,
          updates, and more.
        </p>

        <div className="socials-grid">

          {/* Instagram */}
          <a
            className="social-card instagram-card"
            href="https://www.instagram.com/aromiqperfumes1/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Aromiq Perfumes on Instagram"
          >
            <span className="social-icon">
              <svg viewBox="0 0 24 24" width="38" height="38" fill="none">
                <defs>
                  <linearGradient
                    id="instagram-gradient"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#FFDC80" />
                    <stop offset="50%" stopColor="#E1306C" />
                    <stop offset="100%" stopColor="#833AB4" />
                  </linearGradient>
                </defs>

                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  stroke="url(#instagram-gradient)"
                  strokeWidth="2"
                />

                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="url(#instagram-gradient)"
                  strokeWidth="2"
                />

                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1.2"
                  fill="#E1306C"
                />
              </svg>
            </span>

            <span className="social-name">Instagram</span>
            <span className="social-handle">@aromiqperfumes1</span>
            <span className="social-visit">Visit Profile ↗</span>
          </a>

          {/* TikTok */}
          <a
            className="social-card tiktok-card"
            href="https://www.tiktok.com/@aromiq.perfumes"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Aromiq Perfumes on TikTok"
          >
            <span className="social-icon">
              <svg viewBox="0 0 24 24" width="38" height="38">
                <path
                  fill="#25F4EE"
                  d="M19.5 8.2a6.5 6.5 0 0 1-4.1-1.5v8.1a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v3a2.5 2.5 0 1 0 1.8 2.4V2h3a6.5 6.5 0 0 0 3.6 4.3v1.9Z"
                  transform="translate(-1 1)"
                />

                <path
                  fill="#FE2C55"
                  d="M19.5 8.2a6.5 6.5 0 0 1-4.1-1.5v8.1a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v3a2.5 2.5 0 1 0 1.8 2.4V2h3a6.5 6.5 0 0 0 3.6 4.3v1.9Z"
                  transform="translate(0.5 0)"
                />

                <path
                  fill="#000000"
                  d="M19.5 8.2a6.5 6.5 0 0 1-4.1-1.5v8.1a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v3a2.5 2.5 0 1 0 1.8 2.4V2h3a6.5 6.5 0 0 0 3.6 4.3v1.9Z"
                />
              </svg>
            </span>

            <span className="social-name">TikTok</span>
            <span className="social-handle">@aromiq.perfumes</span>
            <span className="social-visit">Visit Profile ↗</span>
          </a>

        </div>
      </div>

    </section>
  );
};

export default About;
