import { Link } from "react-router-dom";
import "./NotFoundPage.css";

function NotFoundPage() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="container not-found__inner">
        <div className="not-found__visual" aria-hidden="true">
          <svg
            viewBox="0 0 200 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse
              cx="100"
              cy="120"
              rx="70"
              ry="10"
              fill="#333"
              opacity="0.06"
            />
            <circle cx="100" cy="95" r="65" fill="#EDEFEE" />
            <circle cx="100" cy="95" r="50" fill="#fff" />
            <circle cx="100" cy="95" r="35" fill="#EDEFEE" />
            <text
              x="100"
              y="107"
              textAnchor="middle"
              fontFamily="Markazi Text, serif"
              fontSize="42"
              fontWeight="500"
              fill="#495E57"
            >
              ?
            </text>
          </svg>
        </div>

        <p className="not-found__code" aria-hidden="true">
          404
        </p>

        <h1 id="not-found-title" className="not-found__title">
          Página no encontrada
        </h1>

        <p className="not-found__description">
          Parece que este plato no está en nuestro menú. La página que buscas no
          existe o fue movida a otra dirección.
        </p>

        <nav className="not-found__actions" aria-label="Opciones de navegación">
          <Link
            to="/"
            className="btn btn-primary"
            aria-label="Volver a la página de inicio de Little Lemon"
          >
            Volver al inicio
          </Link>
          <Link
            to="/booking"
            className="btn btn-secondary"
            aria-label="Ir a hacer una reserva"
          >
            Hacer una reserva
          </Link>
        </nav>
      </div>
    </section>
  );
}

export default NotFoundPage;
