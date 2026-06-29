import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" aria-label="Bienvenida a Little Lemon">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title display-title">Little Lemon</h1>
          <p className="hero__city subtitle">Chicago</p>
          <p className="hero__description">
            Somos un restaurante familiar mediterráneo enfocado en recetas
            tradicionales con un toque moderno. Cada plato cuenta una historia
            de sabores auténticos del Mediterráneo.
          </p>
          <Link
            to="/booking"
            className="btn btn-primary hero__cta"
            aria-label="Reservar una mesa en Little Lemon"
          >
            Reservar una mesa
          </Link>
        </div>

        <div className="hero__image-wrapper" aria-hidden="true">
          {/* Placeholder visual cuando no hay imagen real */}
          <div className="hero__image-placeholder">
            <svg
              viewBox="0 0 400 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Plato */}
              <ellipse
                cx="200"
                cy="200"
                rx="140"
                ry="20"
                fill="#333"
                opacity="0.08"
              />
              <circle cx="200" cy="170" r="130" fill="#FBDABB" />
              <circle cx="200" cy="170" r="115" fill="#EE9972" />
              <circle cx="200" cy="170" r="95" fill="#fff" opacity="0.6" />

              {/* Comida estilizada */}
              <ellipse cx="200" cy="165" rx="70" ry="50" fill="#495E57" />
              <ellipse cx="185" cy="158" rx="30" ry="22" fill="#F4CE14" />
              <ellipse cx="218" cy="170" rx="25" ry="18" fill="#EE9972" />
              <circle cx="200" cy="152" r="10" fill="#FBDABB" />

              {/* Vapor */}
              <path
                d="M170 100 Q175 85 170 70"
                stroke="#333"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                opacity="0.3"
              />
              <path
                d="M200 95 Q205 78 200 62"
                stroke="#333"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                opacity="0.3"
              />
              <path
                d="M230 100 Q235 83 230 68"
                stroke="#333"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                opacity="0.3"
              />

              {/* Decoración limones */}
              <circle cx="60" cy="60" r="28" fill="#F4CE14" />
              <circle cx="340" cy="80" r="20" fill="#F4CE14" />
              <circle cx="50" cy="270" r="16" fill="#495E57" opacity="0.3" />
              <circle cx="350" cy="260" r="22" fill="#EE9972" opacity="0.4" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
