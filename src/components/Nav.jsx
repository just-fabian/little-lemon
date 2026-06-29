import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Nav.css";

const navLinks = [
  { to: "/", label: "Inicio" },
  { to: "/booking", label: "Reservas" },
  { to: "#menu", label: "Menú" },
  { to: "#about", label: "Nosotros" },
  { to: "#contact", label: "Contacto" },
];

function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="nav" aria-label="Navegación principal">
      {/* Hamburger — solo visible en mobile */}
      <button
        className={`nav__toggle ${isOpen ? "nav__toggle--open" : ""}`}
        onClick={toggleMenu}
        aria-expanded={isOpen}
        aria-controls="main-menu"
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      {/* Overlay mobile */}
      {isOpen && (
        <div className="nav__overlay" onClick={closeMenu} aria-hidden="true" />
      )}

      {/* Links */}
      <ul
        id="main-menu"
        className={`nav__list ${isOpen ? "nav__list--open" : ""}`}
        role="list"
      >
        {navLinks.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `nav__link ${isActive ? "nav__link--active" : ""}`
              }
              onClick={closeMenu}
            >
              {label}
            </NavLink>
          </li>
        ))}

        <li>
          <NavLink
            to="/booking"
            className="btn btn-primary nav__cta"
            onClick={closeMenu}
          >
            Reservar mesa
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;
