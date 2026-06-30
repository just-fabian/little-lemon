import { useReducer, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import BookingForm from '../components/BookingForm'
import { fetchAPI, submitAPI } from '../utils/api'
import './BookingPage.css'

/**
 * Inicializa los horarios disponibles para la fecha actual.
 * Separada de la función reducer para poder ser testeada
 * de forma independiente.
 */
export const initializeTimes = () => {
  const today = new Date().toISOString().split('T')[0]
  return fetchAPI(today)
}

/**
 * Reducer puro que actualiza los horarios disponibles
 * en función de la fecha seleccionada.
 * Exportado para poder ser testeado con unit tests.
 */
export const timesReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return fetchAPI(action.date)
    default:
      return state
  }
}

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(
    timesReducer,
    [],
    initializeTimes
  )
  const navigate = useNavigate()

  /**
   * Actualiza los horarios cuando cambia la fecha.
   * useCallback evita re-renders innecesarios en BookingForm.
   */
  const updateTimes = useCallback((date) => {
    dispatch({ type: 'UPDATE_TIMES', date })
  }, [])

  /**
   * Envía el formulario a la API y navega a la confirmación.
   * Pasa los datos como state de navegación para mostrarlos
   * en ConfirmationPage sin usar estado global.
   */
  const submitForm = useCallback(
    (formData) => {
      const success = submitAPI(formData)
      if (success) {
        navigate('/confirmation', { state: formData })
      }
    },
    [navigate]
  )

  return (
    <div className="booking-page">
      {/* Banner superior */}
      <div className="booking-page__banner" aria-hidden="true">
        <div className="container">
          <p className="booking-page__banner-text">
            🍋 Reservas disponibles de lunes a domingo · (312) 555-0100
          </p>
        </div>
      </div>

      <section
        className="booking-page__section"
        aria-labelledby="booking-page-title"
      >
        <div className="container booking-page__inner">

          {/* Columna izquierda: info */}
          <aside className="booking-page__info" aria-label="Información del restaurante">
            <h1 id="booking-page-title" className="booking-page__title display-title">
              Reserva tu mesa
            </h1>
            <p className="booking-page__subtitle subtitle">Little Lemon</p>

            <p className="booking-page__description">
              Selecciona fecha, horario y número de comensales.
              Te confirmaremos la disponibilidad de inmediato.
            </p>

            <ul
              className="booking-page__perks"
              role="list"
              aria-label="Ventajas de reservar"
            >
              {[
                { icon: '✓', text: 'Sin costo de reserva' },
                { icon: '✓', text: 'Confirmación inmediata' },
                { icon: '✓', text: 'Cancela hasta 2 horas antes' },
                { icon: '✓', text: 'Menú especial para grupos' },
              ].map(({ icon, text }) => (
                <li key={text} className="booking-page__perk">
                  <span className="booking-page__perk-icon" aria-hidden="true">
                    {icon}
                  </span>
                  {text}
                </li>
              ))}
            </ul>

            {/* Horarios de atención */}
            <div className="booking-page__hours">
              <h2 className="booking-page__hours-title">Horarios</h2>
              <dl className="booking-page__hours-list">
                <div>
                  <dt>Lunes – Viernes</dt>
                  <dd>12:00 – 22:00</dd>
                </div>
                <div>
                  <dt>Sábado – Domingo</dt>
                  <dd>11:00 – 23:00</dd>
                </div>
              </dl>
            </div>
          </aside>

          {/* Columna derecha: formulario */}
          <div className="booking-page__form-wrapper">
            <BookingForm
              availableTimes={availableTimes}
              updateTimes={updateTimes}
              submitForm={submitForm}
            />
          </div>

        </div>
      </section>
    </div>
  )
}

export default BookingPage
