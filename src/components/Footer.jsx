import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__grid">
        {/* Brand */}
        <div className="footer__brand">
          <p className="footer__brand-name display-title">Little Lemon</p>
          <p className="footer__tagline">
            Restaurante familiar mediterráneo
            <br />
            en el corazón de Chicago.
          </p>
        </div>

        {/* Navegación */}
        <nav aria-label="Navegación del footer">
          <h3 className="footer__heading">Navegación</h3>
          <ul role="list" className="footer__list">
            <li>
              <Link to="/">Inicio</Link>
            </li>
            <li>
              <Link to="/booking">Reservas</Link>
            </li>
            <li>
              <a href="#menu">Menú</a>
            </li>
            <li>
              <a href="#about">Nosotros</a>
            </li>
          </ul>
        </nav>

        {/* Contacto */}
        <address className="footer__contact">
          <h3 className="footer__heading">Contacto</h3>
          <ul role="list" className="footer__list">
            <li>
              <a href="tel:+13125550100" aria-label="Llamar al restaurante">
                (312) 555-0100
              </a>
            </li>
            <li>
              <a
                href="mailto:reservas@littlelemon.com"
                aria-label="Enviar email"
              >
                reservas@littlelemon.com
              </a>
            </li>
            <li>123 W Madison St, Chicago IL</li>
            <li>Lun–Vie: 12:00–22:00</li>
            <li>Sáb–Dom: 11:00–23:00</li>
          </ul>
        </address>

        {/* Redes */}
        <div className="footer__social">
          <h3 className="footer__heading">Redes sociales</h3>
          <ul role="list" className="footer__list">
            <li>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Little Lemon en Facebook"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Little Lemon en Instagram"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Little Lemon en Twitter/X"
              >
                Twitter / X
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© {currentYear} Little Lemon. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
