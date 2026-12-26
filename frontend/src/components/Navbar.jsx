
import { NavLink } from "react-router-dom";

const Navbar = ({ items, onNavigate }) => {
  return (
    <nav className="luxury-nav" aria-label="Main navigation">
      <ul className="nav-list">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === "/"}
              onClick={onNavigate}
              className={({ isActive }) =>
                isActive ? "luxury-nav-item active" : "luxury-nav-item"
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
