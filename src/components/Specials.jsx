import { Link } from "react-router-dom";
import "./Specials.css";

/* Datos de los platos especiales del restaurante */
const specials = [
  {
    id: 1,
    name: "Greek Salad",
    price: "$12.99",
    description:
      "La clásica ensalada griega de pepino fresco, pimientos, aceitunas Kalamata, tomates cherry y queso feta, con nuestro aderezo mediterráneo de limón y orégano.",
    emoji: "🥗",
    category: "Entrada",
  },
  {
    id: 2,
    name: "Bruschetta",
    price: "$5.99",
    description:
      "Pan artesanal tostado con tomate fresco, ajo y albahaca. Regado con aceite de oliva extra virgen importado directamente de Grecia.",
    emoji: "🍞",
    category: "Aperitivo",
  },
  {
    id: 3,
    name: "Lemon Dessert",
    price: "$5.00",
    description:
      "Postre de limón hecho a mano siguiendo la receta de la abuela. Cremoso, refrescante, con la acidez perfecta para cerrar una comida mediterránea.",
    emoji: "🍋",
    category: "Postre",
  },
];

function SpecialCard({ name, price, description, emoji, category }) {
  return (
    <article className="special-card" aria-label={`Plato: ${name}`}>
      {/* Imagen / placeholder */}
      <div className="special-card__image" aria-hidden="true">
        <span className="special-card__emoji" role="img" aria-label={name}>
          {emoji}
        </span>
        <span className="special-card__category">{category}</span>
      </div>

      {/* Contenido */}
      <div className="special-card__body">
        <div className="special-card__header">
          <h3 className="card-title special-card__name">{name}</h3>
          <p className="special-card__price" aria-label={`Precio: ${price}`}>
            {price}
          </p>
        </div>
        <p className="special-card__description">{description}</p>

        <Link
          to="/booking"
          className="special-card__order"
          aria-label={`Reservar para pedir ${name}`}
        >
          Reservar →
        </Link>
      </div>
    </article>
  );
}

function Specials() {
  return (
    <section className="specials" aria-labelledby="specials-title">
      <div className="container">
        <div className="specials__header">
          <h2 id="specials-title" className="section-title">
            Especiales de esta semana
          </h2>
          <Link
            to="#menu"
            className="btn btn-primary specials__menu-btn"
            aria-label="Ver el menú completo"
          >
            Menú completo
          </Link>
        </div>

        <ul
          className="specials__grid"
          role="list"
          aria-label="Lista de platos especiales"
        >
          {specials.map((dish) => (
            <li key={dish.id}>
              <SpecialCard {...dish} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Specials;
