
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "./Navbar";

const Header = ({ title, tagline, cartCount }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const menu = [
    { label: "Home", to: "/" },
    { label: "Perfumes", to: "/perfumes" },
    { label: "Aromiq Creations", to: "/aromiq-creations" },
    { label: "About", to: "/about" },
    {
      label: cartCount > 0 ? `Cart (${cartCount})` : "Cart",
      to: "/cart",
    },
  ];

  // Close the mobile menu whenever the user changes page.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="header luxury-header">
      <div className="luxury-header-inner">

        {/* BRAND */}
        <Link to="/" className="luxury-brand">
          <span className="luxury-brand-name">
            {title || "AROMIQ PERFUMES"}
          </span>

          <span className="luxury-brand-tagline">
            {tagline || "THE ART OF FRAGRANCE"}
          </span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className={`luxury-menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* NAVIGATION */}
        <div className={`luxury-navigation ${menuOpen ? "menu-open" : ""}`}>
          <Navbar
            items={menu}
            onNavigate={() => setMenuOpen(false)}
          />

          <Link
            className="luxury-lab-link"
            to="/my-perfume-lab"
            onClick={() => setMenuOpen(false)}
          >
            <span className="lab-star">✦</span>
            My Perfume Lab
          </Link>
        </div>

      </div>
    </header>
  );
};

export default Header;
