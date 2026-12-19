import { STORE, chatLink } from "../config";

const About = () => {
  return (
    <section>
      <h2 className="section-title">About {STORE.name}</h2>
      <p className="about-text">
        {STORE.name} is a perfume store offering fragrances in several sizes, so
        you can choose a small bottle to try or a large one to keep.
      </p>

      <div className="contact-box">
        <h3>Order or ask us anything</h3>
        <p>Add perfumes to your cart and send your order on WhatsApp, or message us directly.</p>
        <a className="btn btn-whatsapp" href={chatLink()} target="_blank" rel="noreferrer">
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
};

export default About;
