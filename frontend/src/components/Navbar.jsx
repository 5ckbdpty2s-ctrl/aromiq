import { NavLink } from "react-router-dom";

// Props: items = array of { label, to }  (array prop + map, Week 2)
// NavLink = Link + it adds the class "active" to the current page (Week 4)
const Navbar = ({ items }) => {
  return (
    <nav>
      <ul className="nav-list">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.to === "/"}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
