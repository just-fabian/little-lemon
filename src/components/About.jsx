import "./About.css";

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="container about__inner">
        {/* Texto */}
        <div className="about__content">
          <p className="about__eyebrow">Nuestra historia</p>
          <h2 id="about-title" className="display-title about__title">
            Little Lemon
          </h2>
          <p className="subtitle about__location">Chicago</p>

          <div className="about__body">
            <p>
              Little Lemon fue fundado por los hermanos Mario y Adrian Martínez,
              quienes crecieron cocinando junto a su abuela en las costas del
              Mediterráneo. En 2004 trajeron esas recetas a Chicago con un sueño
              simple: que cada persona que entrara por nuestra puerta se
              sintiera como en casa.
            </p>
            <p>
              Nuestra cocina celebra los sabores puros del Mediterráneo — aceite
              de oliva, hierbas frescas, cítricos — combinados con ingredientes
              locales de temporada. Sin artificios, sin complicaciones, solo
              comida buena hecha con amor.
            </p>
          </div>
        </div>

        {/* Imágenes estilizadas */}
        <div className="about__images" aria-hidden="true">
          <div className="about__image about__image--main">
            <svg
              viewBox="0 0 280 340"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Chef cocinando */}
              <rect width="280" height="340" rx="12" fill="#FBDABB" />
              {/* Cuerpo del chef */}
              <rect
                x="100"
                y="160"
                width="80"
                height="100"
                rx="8"
                fill="white"
              />
              {/* Cabeza */}
              <circle cx="140" cy="130" r="35" fill="#EE9972" />
              {/* Gorro de chef */}
              <rect x="110" y="90" width="60" height="50" rx="8" fill="white" />
              <rect
                x="105"
                y="115"
                width="70"
                height="12"
                rx="4"
                fill="white"
              />
              {/* Sartén */}
              <ellipse cx="185" cy="195" rx="30" ry="8" fill="#495E57" />
              <rect x="185" y="187" width="45" height="8" rx="4" fill="#333" />
              {/* Vapor */}
              <path
                d="M175 175 Q178 160 175 148"
                stroke="#495E57"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                opacity="0.4"
              />
              <path
                d="M190 170 Q193 155 190 143"
                stroke="#495E57"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                opacity="0.4"
              />
              {/* Delantal */}
              <rect
                x="115"
                y="185"
                width="50"
                height="70"
                rx="4"
                fill="#F4CE14"
                opacity="0.8"
              />
              {/* Texto decorativo */}
              <text
                x="140"
                y="305"
                textAnchor="middle"
                fontFamily="Karla, sans-serif"
                fontSize="13"
                fill="#495E57"
                fontWeight="700"
                opacity="0.6"
              >
                desde 2004
              </text>
            </svg>
          </div>

          <div className="about__image about__image--secondary">
            <svg
              viewBox="0 0 220 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Interior del restaurante */}
              <rect width="220" height="260" rx="12" fill="#495E57" />
              {/* Mesas */}
              <rect
                x="30"
                y="140"
                width="60"
                height="8"
                rx="4"
                fill="#F4CE14"
              />
              <rect
                x="130"
                y="120"
                width="60"
                height="8"
                rx="4"
                fill="#F4CE14"
              />
              {/* Patas */}
              <rect
                x="52"
                y="148"
                width="4"
                height="40"
                rx="2"
                fill="#F4CE14"
                opacity="0.6"
              />
              <rect
                x="70"
                y="148"
                width="4"
                height="40"
                rx="2"
                fill="#F4CE14"
                opacity="0.6"
              />
              <rect
                x="148"
                y="128"
                width="4"
                height="40"
                rx="2"
                fill="#F4CE14"
                opacity="0.6"
              />
              <rect
                x="168"
                y="128"
                width="4"
                height="40"
                rx="2"
                fill="#F4CE14"
                opacity="0.6"
              />
              {/* Sillas */}
              <rect
                x="25"
                y="158"
                width="18"
                height="14"
                rx="3"
                fill="#FBDABB"
              />
              <rect
                x="77"
                y="158"
                width="18"
                height="14"
                rx="3"
                fill="#FBDABB"
              />
              <rect
                x="123"
                y="140"
                width="18"
                height="14"
                rx="3"
                fill="#FBDABB"
              />
              <rect
                x="179"
                y="140"
                width="18"
                height="14"
                rx="3"
                fill="#FBDABB"
              />
              {/* Ventana / fondo */}
              <rect
                x="20"
                y="30"
                width="80"
                height="70"
                rx="8"
                fill="#FBDABB"
                opacity="0.2"
              />
              <rect
                x="120"
                y="20"
                width="80"
                height="90"
                rx="8"
                fill="#FBDABB"
                opacity="0.2"
              />
              {/* Plantas */}
              <circle cx="30" cy="210" r="18" fill="#EE9972" opacity="0.6" />
              <circle cx="190" cy="220" r="15" fill="#EE9972" opacity="0.5" />
              {/* Texto */}
              <text
                x="110"
                y="250"
                textAnchor="middle"
                fontFamily="Karla, sans-serif"
                fontSize="11"
                fill="#F4CE14"
                fontWeight="700"
                opacity="0.7"
              >
                Chicago, Illinois
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
