import { Link } from "react-router-dom";
import Nav from "./Nav";
import "./Header.css";

function Header() {
  return (
    <header className="header" role="banner">
      <div className="container header__inner">
        <Link
          to="/"
          className="header__logo"
          aria-label="Little Lemon — ir al inicio"
        >
          <svg
            width="180"
            height="48"
            viewBox="0 0 180 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <ellipse cx="22" cy="24" rx="18" ry="22" fill="#F4CE14" />
            <ellipse
              cx="22"
              cy="24"
              rx="18"
              ry="22"
              fill="url(#lemon-shade)"
              opacity="0.3"
            />
            <ellipse
              cx="22"
              cy="14"
              rx="5"
              ry="3"
              fill="#495E57"
              opacity="0.2"
            />
            <line
              x1="22"
              y1="2"
              x2="22"
              y2="9"
              stroke="#495E57"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <defs>
              <radialGradient id="lemon-shade" cx="30%" cy="30%">
                <stop offset="0%" stopColor="white" />
                <stop offset="100%" stopColor="#495E57" />
              </radialGradient>
            </defs>
            <text
              x="50"
              y="20"
              fontFamily="'Markazi Text', serif"
              fontSize="22"
              fontWeight="500"
              fill="#495E57"
            >
              Little Lemon
            </text>
            <text
              x="50"
              y="38"
              fontFamily="'Karla', sans-serif"
              fontSize="11"
              fontWeight="400"
              fill="#495E57"
              letterSpacing="2"
            >
              CHICAGO
            </text>
          </svg>
        </Link>

        <Nav />
      </div>
    </header>
  );
}

export default Header;
