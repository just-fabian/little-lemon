import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Maria G.",
    rating: 5,
    comment:
      "La mejor bruschetta que he probado en Chicago. El ambiente es acogedor y el servicio es excepcional. Volvería mil veces.",
    initials: "MG",
    color: "#495E57",
  },
  {
    id: 2,
    name: "James T.",
    rating: 5,
    comment:
      "El Lemon Dessert es simplemente increíble. Se nota que todo está hecho con ingredientes frescos y mucho amor por la cocina mediterránea.",
    initials: "JT",
    color: "#EE9972",
  },
  {
    id: 3,
    name: "Sofia R.",
    rating: 4,
    comment:
      "Reservé para nuestro aniversario y fue una experiencia perfecta. La ensalada griega es auténtica y el personal muy atento.",
    initials: "SR",
    color: "#F4CE14",
  },
  {
    id: 4,
    name: "Ahmed K.",
    rating: 5,
    comment:
      "Los sabores me transportan directamente al Mediterráneo. Un restaurante que cuida cada detalle, desde la presentación hasta el servicio.",
    initials: "AK",
    color: "#495E57",
  },
];

/* Renderiza las estrellas de rating */
function StarRating({ rating, max = 5 }) {
  return (
    <div
      className="star-rating"
      aria-label={`Calificación: ${rating} de ${max} estrellas`}
      role="img"
    >
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={`star ${i < rating ? "star--filled" : "star--empty"}`}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}

function TestimonialCard({ name, rating, comment, initials, color }) {
  return (
    <article className="testimonial-card" aria-label={`Reseña de ${name}`}>
      <StarRating rating={rating} />

      <blockquote className="testimonial-card__quote">
        <p>{comment}</p>
      </blockquote>

      <footer className="testimonial-card__author">
        {/* Avatar con iniciales */}
        <div
          className="testimonial-card__avatar"
          aria-hidden="true"
          style={{
            background: color,
            color: color === "#F4CE14" ? "#333" : "#fff",
          }}
        >
          {initials}
        </div>
        <cite className="testimonial-card__name">{name}</cite>
      </footer>
    </article>
  );
}

function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <h2
          id="testimonials-title"
          className="section-title testimonials__title"
        >
          Lo que dicen nuestros clientes
        </h2>

        <ul
          className="testimonials__grid"
          role="list"
          aria-label="Reseñas de clientes"
        >
          {testimonials.map((t) => (
            <li key={t.id}>
              <TestimonialCard {...t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Testimonials;
