import { useState } from "react";
import { validateBookingForm } from "../utils/validation";

function BookingForm({ availableTimes, updateTimes, submitForm }) {
  const [values, setValues] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (name === "date") updateTimes(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    submitForm(values);
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Formulario de reserva" noValidate>
      <div role="group">
        <label htmlFor="date">Fecha *</label>
        <input
          type="date"
          id="date"
          name="date"
          value={values.date}
          onChange={handleChange}
          min={new Date().toISOString().split("T")[0]}
          aria-required="true"
          aria-describedby={errors.date ? "date-error" : undefined}
          aria-invalid={!!errors.date}
        />
        {errors.date && (
          <span id="date-error" role="alert" aria-live="polite">
            {errors.date}
          </span>
        )}
      </div>

      <div role="group">
        <label htmlFor="time">Horario *</label>
        <select
          id="time"
          name="time"
          value={values.time}
          onChange={handleChange}
          aria-required="true"
          aria-describedby={errors.time ? "time-error" : undefined}
          aria-invalid={!!errors.time}
        >
          <option value="">Seleccionar horario</option>
          {availableTimes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {errors.time && (
          <span id="time-error" role="alert" aria-live="polite">
            {errors.time}
          </span>
        )}
      </div>

      <div role="group">
        <label htmlFor="guests">Número de comensales *</label>
        <input
          type="number"
          id="guests"
          name="guests"
          value={values.guests}
          onChange={handleChange}
          min="1"
          max="10"
          aria-required="true"
          aria-describedby={errors.guests ? "guests-error" : undefined}
          aria-invalid={!!errors.guests}
        />
        {errors.guests && (
          <span id="guests-error" role="alert" aria-live="polite">
            {errors.guests}
          </span>
        )}
      </div>

      <div role="group">
        <label htmlFor="occasion">Ocasión *</label>
        <select
          id="occasion"
          name="occasion"
          value={values.occasion}
          onChange={handleChange}
          aria-required="true"
          aria-describedby={errors.occasion ? "occasion-error" : undefined}
          aria-invalid={!!errors.occasion}
        >
          <option value="">Seleccionar ocasión</option>
          <option value="birthday">Cumpleaños</option>
          <option value="anniversary">Aniversario</option>
          <option value="business">Negocio</option>
          <option value="other">Otra</option>
        </select>
        {errors.occasion && (
          <span id="occasion-error" role="alert" aria-live="polite">
            {errors.occasion}
          </span>
        )}
      </div>

      <button type="submit" aria-label="Confirmar reserva de mesa">
        Reservar mesa
      </button>
    </form>
  );
}

export default BookingForm;
