import { useLocation, Link, Navigate } from 'react-router-dom'
import './ConfirmationPage.css'

function ConfirmationPage() {
  const { state } = useLocation()

  // Si alguien accede directo a /confirmation sin datos → redirigir
  if (!state) {
    return <Navigate to="/booking" replace />
  }

  const { date, time, guests, occasion } = state

  // Formatear fecha legible
  const formattedDate = new Date(date + 'T12:00:00').toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const occasionLabels = {
    birthday:    'Cumpleaños',
    anniversary: 'Aniversario',
    business:    'Negocio',
    other:       'Otra ocasión',
  }

  return (
    <section className="confirmation" aria-labelledby="confirmation-title">
      <div className="container confirmation__inner">

        {/* Ícono de éxito */}
        <div className="confirmation__icon" aria-hidden="true">
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="40" fill="#495E57"/>
            <path
              d="M22 40 L34 52 L58 28"
              stroke="#F4CE14"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 id="confirmation-title" className="confirmation__title">
          ¡Reserva confirmada!
        </h1>

        <p className="confirmation__subtitle">
          Te esperamos en Little Lemon. Aquí están los detalles de tu reserva:
        </p>

        {/* Detalles de la reserva */}
        <dl className="confirmation__details" aria-label="Detalles de la reserva">
          <div className="confirmation__detail-row">
            <dt>Fecha</dt>
            <dd>{formattedDate}</dd>
          </div>
          <div className="confirmation__detail-row">
            <dt>Horario</dt>
            <dd>{time} hrs</dd>
          </div>
          <div className="confirmation__detail-row">
            <dt>Comensales</dt>
            <dd>
              {guests} {Number(guests) === 1 ? 'persona' : 'personas'}
            </dd>
          </div>
          <div className="confirmation__detail-row">
            <dt>Ocasión</dt>
            <dd>{occasionLabels[occasion] || occasion}</dd>
          </div>
        </dl>

        {/* Info adicional */}
        <aside className="confirmation__note" role="note">
          <p>
            📍 <strong>123 W Madison St, Chicago, IL</strong>
          </p>
          <p>
            Si necesitas modificar tu reserva, llámanos al{' '}
            <a href="tel:+13125550100">(312) 555-0100</a>
          </p>
        </aside>

        {/* Acciones */}
        <nav
          className="confirmation__actions"
          aria-label="Acciones post-reserva"
        >
          <Link
            to="/"
            className="btn btn-primary"
            aria-label="Volver a la página de inicio"
          >
            Volver al inicio
          </Link>
          <Link
            to="/booking"
            className="btn btn-secondary"
            aria-label="Hacer otra reserva"
          >
            Nueva reserva
          </Link>
        </nav>

      </div>
    </section>
  )
}

export default ConfirmationPage
