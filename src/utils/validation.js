/**
 * validateBookingForm
 *
 * Valida los datos del formulario de reserva.
 * Retorna un objeto con los errores encontrados.
 * Si no hay errores, retorna un objeto vacío {}.
 *
 * @param {Object} values - Valores del formulario
 * @param {string} values.date      - Fecha seleccionada (YYYY-MM-DD)
 * @param {string} values.time      - Horario seleccionado (HH:MM)
 * @param {number|string} values.guests    - Número de comensales (1–10)
 * @param {string} values.occasion  - Ocasión seleccionada
 * @param {string} [values.specialRequests] - Peticiones especiales (opcional)
 * @returns {Object} errors - Mapa campo → mensaje de error
 */
export const validateBookingForm = (values) => {
  const errors = {};

  /* ---- Fecha ---- */
  if (!values.date || values.date.trim() === "") {
    errors.date = "La fecha es requerida";
  } else {
    const selected = new Date(values.date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isNaN(selected.getTime())) {
      errors.date = "La fecha ingresada no es válida";
    } else if (selected < today) {
      errors.date = "La fecha debe ser hoy o posterior";
    }
  }

  /* ---- Horario ---- */
  if (!values.time || values.time.trim() === "") {
    errors.time = "El horario es requerido";
  }

  /* ---- Comensales ---- */
  const guests = Number(values.guests);
  if (
    values.guests === "" ||
    values.guests === null ||
    values.guests === undefined
  ) {
    errors.guests = "El número de comensales es requerido";
  } else if (isNaN(guests)) {
    errors.guests = "Ingresa un número válido";
  } else if (!Number.isInteger(guests)) {
    errors.guests = "Debe ser un número entero";
  } else if (guests < 1) {
    errors.guests = "Mínimo 1 comensal";
  } else if (guests > 10) {
    errors.guests =
      "Máximo 10 comensales por reserva. Para grupos más grandes llámanos.";
  }

  /* ---- Ocasión ---- */
  const validOccasions = ["birthday", "anniversary", "business", "other"];
  if (!values.occasion || values.occasion.trim() === "") {
    errors.occasion = "Selecciona una ocasión";
  } else if (!validOccasions.includes(values.occasion)) {
    errors.occasion = "Ocasión no válida";
  }

  /* ---- Peticiones especiales (opcional pero con límite) ---- */
  if (values.specialRequests && values.specialRequests.length > 300) {
    errors.specialRequests = "Máximo 300 caracteres permitidos";
  }

  return errors;
};

/**
 * isFormValid
 * Helper para saber si el formulario completo es válido
 * sin necesidad de parsear el objeto de errores.
 *
 * @param {Object} values - Valores del formulario
 * @returns {boolean}
 */
export const isFormValid = (values) => {
  return Object.keys(validateBookingForm(values)).length === 0;
};
