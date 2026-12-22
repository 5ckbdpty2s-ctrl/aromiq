import Navbar from "./Navbar";
import { Link } from "react-router-dom";

const Header = ({ title, tagline, cartCount }) => {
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

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand-block">
          <h1>{title}</h1>
          <p className="tagline">{tagline}</p>
        </div>

        <div className="header-navigation">
          <Navbar items={menu} />

          <Link className="lab-nav-link" to="/my-perfume-lab">
            ✨ My Perfume Lab
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;