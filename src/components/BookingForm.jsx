import { useState } from 'react'
import { validateBookingForm } from '../utils/validation'
import './BookingForm.css'

/**
 * BookingForm
 * Formulario de reserva con:
 * - Validación en tiempo real al blur (pierde foco)
 * - Validación completa al submit
 * - ARIA attributes: aria-required, aria-invalid, aria-describedby
 * - live regions para errores (aria-live="polite")
 * - Labels explícitos vinculados con htmlFor/id
 */
function BookingForm({ availableTimes, updateTimes, submitForm }) {
  const [values, setValues] = useState({
    date: '',
    time: '',
    guests: 1,
    occasion: '',
    specialRequests: '',
  })
  const [errors, setErrors]   = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  /* Min date = hoy en formato YYYY-MM-DD */
  const today = new Date().toISOString().split('T')[0]

  /* Actualiza valor y limpia error del campo si ya era válido */
  const handleChange = (e) => {
    const { name, value } = e.target
    const updated = { ...values, [name]: value }
    setValues(updated)

    if (name === 'date' && value) {
      updateTimes(value)
    }

    /* Re-validar solo el campo modificado si ya fue tocado */
    if (touched[name]) {
      const fieldErrors = validateBookingForm(updated)
      setErrors((prev) => ({
        ...prev,
        [name]: fieldErrors[name] || undefined,
      }))
    }
  }

  /* Marca campo como tocado y valida al perder foco */
  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const fieldErrors = validateBookingForm(values)
    setErrors((prev) => ({
      ...prev,
      [name]: fieldErrors[name] || undefined,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    /* Marcar todos como tocados */
    const allTouched = Object.keys(values).reduce(
      (acc, k) => ({ ...acc, [k]: true }),
      {}
    )
    setTouched(allTouched)

    const validationErrors = validateBookingForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setIsSubmitting(false)
      /* Mover foco al primer campo con error para accesibilidad */
      const firstErrorField = document.querySelector('[aria-invalid="true"]')
      firstErrorField?.focus()
      return
    }

    submitForm(values)
    setIsSubmitting(false)
  }

  /* Helper: clases del input según estado de validación */
  const inputClass = (name) =>
    `form-field__input ${
      errors[name] && touched[name] ? 'form-field__input--error' : ''
    } ${
      !errors[name] && touched[name] && values[name] ? 'form-field__input--valid' : ''
    }`

  return (
    <form
      onSubmit={handleSubmit}
      className="booking-form"
      aria-label="Formulario de reserva de mesa"
      noValidate
    >
      <h2 className="booking-form__heading">Detalles de la reserva</h2>

      {/* ---- Fecha ---- */}
      <div className="form-field">
        <label htmlFor="res-date" className="form-field__label">
          Fecha <span aria-hidden="true" className="form-field__required">*</span>
        </label>
        <input
          type="date"
          id="res-date"
          name="date"
          value={values.date}
          onChange={handleChange}
          onBlur={handleBlur}
          min={today}
          className={inputClass('date')}
          aria-required="true"
          aria-invalid={!!(errors.date && touched.date)}
          aria-describedby={errors.date && touched.date ? 'date-error' : 'date-hint'}
        />
        <span id="date-hint" className="form-field__hint">
          Solo fechas a partir de hoy
        </span>
        {errors.date && touched.date && (
          <span
            id="date-error"
            className="form-field__error"
            role="alert"
            aria-live="polite"
          >
            {errors.date}
          </span>
        )}
      </div>

      {/* ---- Horario ---- */}
      <div className="form-field">
        <label htmlFor="res-time" className="form-field__label">
          Horario <span aria-hidden="true" className="form-field__required">*</span>
        </label>
        <select
          id="res-time"
          name="time"
          value={values.time}
          onChange={handleChange}
          onBlur={handleBlur}
          className={inputClass('time')}
          aria-required="true"
          aria-invalid={!!(errors.time && touched.time)}
          aria-describedby={
            errors.time && touched.time ? 'time-error' : 'time-hint'
          }
        >
          <option value="">-- Seleccionar horario --</option>
          {availableTimes.length === 0 ? (
            <option value="" disabled>
              Selecciona una fecha primero
            </option>
          ) : (
            availableTimes.map((t) => (
              <option key={t} value={t}>
                {t} hrs
              </option>
            ))
          )}
        </select>
        <span id="time-hint" className="form-field__hint">
          Los horarios cambian según la fecha seleccionada
        </span>
        {errors.time && touched.time && (
          <span
            id="time-error"
            className="form-field__error"
            role="alert"
            aria-live="polite"
          >
            {errors.time}
          </span>
        )}
      </div>

      {/* ---- Fila: Comensales + Ocasión ---- */}
      <div className="form-row">
        {/* Comensales */}
        <div className="form-field">
          <label htmlFor="guests" className="form-field__label">
            Comensales <span aria-hidden="true" className="form-field__required">*</span>
          </label>
          <input
            type="number"
            id="guests"
            name="guests"
            value={values.guests}
            onChange={handleChange}
            onBlur={handleBlur}
            min="1"
            max="10"
            className={inputClass('guests')}
            aria-required="true"
            aria-invalid={!!(errors.guests && touched.guests)}
            aria-describedby={
              errors.guests && touched.guests ? 'guests-error' : 'guests-hint'
            }
          />
          <span id="guests-hint" className="form-field__hint">
            Máximo 10 personas
          </span>
          {errors.guests && touched.guests && (
            <span
              id="guests-error"
              className="form-field__error"
              role="alert"
              aria-live="polite"
            >
              {errors.guests}
            </span>
          )}
        </div>

        {/* Ocasión */}
        <div className="form-field">
          <label htmlFor="occasion" className="form-field__label">
            Ocasión <span aria-hidden="true" className="form-field__required">*</span>
          </label>
          <select
            id="occasion"
            name="occasion"
            value={values.occasion}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass('occasion')}
            aria-required="true"
            aria-invalid={!!(errors.occasion && touched.occasion)}
            aria-describedby={
              errors.occasion && touched.occasion ? 'occasion-error' : undefined
            }
          >
            <option value="">-- Seleccionar --</option>
            <option value="birthday">🎂 Cumpleaños</option>
            <option value="anniversary">💑 Aniversario</option>
            <option value="business">💼 Negocio</option>
            <option value="other">🍽️ Otra ocasión</option>
          </select>
          {errors.occasion && touched.occasion && (
            <span
              id="occasion-error"
              className="form-field__error"
              role="alert"
              aria-live="polite"
            >
              {errors.occasion}
            </span>
          )}
        </div>
      </div>

      {/* ---- Peticiones especiales (opcional) ---- */}
      <div className="form-field">
        <label htmlFor="special-requests" className="form-field__label">
          Peticiones especiales{' '}
          <span className="form-field__optional">(opcional)</span>
        </label>
        <textarea
          id="special-requests"
          name="specialRequests"
          value={values.specialRequests}
          onChange={handleChange}
          rows={3}
          maxLength={300}
          placeholder="Alergias, silla alta para bebé, decoración especial..."
          className="form-field__input form-field__textarea"
          aria-describedby="special-requests-hint"
        />
        <span id="special-requests-hint" className="form-field__hint">
          Máximo 300 caracteres · {300 - values.specialRequests.length} restantes
        </span>
      </div>

      {/* ---- Submit ---- */}
      <button
        type="submit"
        className="btn btn-primary booking-form__submit"
        disabled={isSubmitting}
        aria-label="Confirmar reserva de mesa en Little Lemon"
      >
        {isSubmitting ? 'Procesando...' : 'Confirmar reserva'}
      </button>

      <p className="booking-form__disclaimer">
        Al confirmar aceptas nuestros{' '}
        <a href="#terms" aria-label="Ver términos y condiciones">
          términos y condiciones
        </a>
        . Los campos marcados con <span aria-hidden="true">*</span>{' '}
        <span className="sr-only">asterisco</span> son obligatorios.
      </p>
    </form>
  )
}

export default BookingForm
