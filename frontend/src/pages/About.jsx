
import { STORE, chatLink } from "../config";
import "./About.css";

const About = () => {
  return (
    <main className="aromiq-about">

      {/* HERO */}
      <section className="aromiq-about-hero">
        <div className="aromiq-about-hero-content">
          <span className="aromiq-about-eyebrow">
            THE WORLD OF AROMIQ
          </span>

          <h1>
            More Than a Fragrance.
            <span> An Expression of You.</span>
          </h1>

          <div className="aromiq-about-gold-line" />

          <p>
            Welcome to {STORE.name}, where fragrance becomes part of
            your identity. Discover captivating scents, explore new
            favorites, and find the fragrance that feels uniquely yours.
          </p>

          <a href="#our-story" className="aromiq-about-hero-link">
            Discover our story <span>↓</span>
          </a>
        </div>

        <div className="aromiq-about-decoration" aria-hidden="true">
          <div className="aromiq-about-orbit orbit-one" />
          <div className="aromiq-about-orbit orbit-two" />
          <div className="aromiq-about-monogram">A</div>
          <span className="aromiq-about-decoration-caption">
            A SIGNATURE OF ELEGANCE
          </span>
        </div>

        <div className="aromiq-about-hero-bottom">
          <span>AROMIQ PERFUMES</span>
          <span>DISCOVER YOUR SIGNATURE</span>
        </div>
      </section>

      {/* STORY */}
      <section className="aromiq-about-story" id="our-story">
        <div className="aromiq-about-story-label">
          <span className="aromiq-about-eyebrow">OUR PHILOSOPHY</span>
          <span className="aromiq-about-story-number">01 / 03</span>
        </div>

        <div className="aromiq-about-story-content">
          <h2>
            Every scent has
            <span> a story to tell.</span>
          </h2>

          <p>
            We believe fragrance is more than something you wear.
            It is a memory, a feeling, and a personal signature that
            stays with you long after the moment has passed.
          </p>

          <p>
            At {STORE.name}, our collection brings together fragrances
            for different personalities, occasions, and moods. Whether
            you prefer something fresh, warm, bold, or timeless, your
            next favorite scent is waiting to be discovered.
          </p>
        </div>
      </section>

      {/* BRAND VALUES */}
      <section className="aromiq-about-values">
        <div className="aromiq-about-section-heading">
          <span className="aromiq-about-eyebrow">THE AROMIQ EXPERIENCE</span>
          <h2>What Makes a Fragrance <span>Memorable?</span></h2>
          <p>
            The little details that make every fragrance discovery special.
          </p>
        </div>

        <div className="aromiq-about-values-grid">
          <article className="aromiq-about-value">
            <span className="aromiq-about-value-number">01</span>
            <div className="aromiq-about-value-symbol">✧</div>
            <h3>Discover</h3>
            <p>
              Explore a selection of fragrances and find scents
              that match your taste and personality.
            </p>
          </article>

          <article className="aromiq-about-value">
            <span className="aromiq-about-value-number">02</span>
            <div className="aromiq-about-value-symbol">◇</div>
            <h3>Express</h3>
            <p>
              Choose a fragrance that reflects your character,
              your mood, and your individual style.
            </p>
          </article>

          <article className="aromiq-about-value">
            <span className="aromiq-about-value-number">03</span>
            <div className="aromiq-about-value-symbol">✦</div>
            <h3>Remember</h3>
            <p>
              Make everyday moments more meaningful with a scent
              that becomes part of your story.
            </p>
          </article>
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="aromiq-about-statement">
        <span className="aromiq-about-statement-mark">“</span>

        <p>
          Your fragrance is your invisible signature.
          Make it unforgettable.
        </p>

        <span className="aromiq-about-statement-brand">
          AROMIQ PERFUMES
        </span>
      </section>

      {/* CONTACT */}
      <section className="aromiq-about-contact">
        <div className="aromiq-about-contact-content">
          <span className="aromiq-about-eyebrow">
            WE ARE HERE FOR YOU
          </span>

          <h2>
            Let's find your
            <span> next signature scent.</span>
          </h2>

          <p>
            Have a question, need help choosing a fragrance, or want
            to place an order? We'd love to hear from you.
          </p>

          <a
            className="aromiq-about-contact-button"
            href={chatLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat with us on WhatsApp <span>↗</span>
          </a>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="aromiq-about-socials">
        <div className="aromiq-about-section-heading">
          <span className="aromiq-about-eyebrow">STAY CONNECTED</span>

          <h2>
            Follow the world of
            <span> Aromiq.</span>
          </h2>

          <p>
            Discover new arrivals, fragrance inspiration, and updates
            from Aromiq Perfumes.
          </p>
        </div>

        <div className="aromiq-about-social-grid">

          <a
            className="aromiq-about-social-card"
            href="https://www.instagram.com/aromiqperfumes1/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Aromiq Perfumes on Instagram"
          >
            <div className="aromiq-about-social-icon">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </div>

            <div>
              <span className="aromiq-about-social-platform">INSTAGRAM</span>
              <h3>@aromiqperfumes1</h3>
              <p>Follow our fragrance journey.</p>
            </div>

            <span className="aromiq-about-social-arrow">↗</span>
          </a>

          <a
            className="aromiq-about-social-card"
            href="https://www.tiktok.com/@aromiq.perfumes"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Aromiq Perfumes on TikTok"
          >
            <div className="aromiq-about-social-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.5 8.2a6.5 6.5 0 0 1-4.1-1.5v8.1a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v3a2.5 2.5 0 1 0 1.8 2.4V2h3a6.5 6.5 0 0 0 3.6 4.3v1.9Z" />
              </svg>
            </div>

            <div>
              <span className="aromiq-about-social-platform">TIKTOK</span>
              <h3>@aromiq.perfumes</h3>
              <p>Discover our latest content.</p>
            </div>

            <span className="aromiq-about-social-arrow">↗</span>
          </a>

        </div>
      </section>

    </main>
  );
};

export default About;
