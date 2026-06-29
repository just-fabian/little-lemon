export const validateBookingForm = (values) => {
  const errors = {};

  if (!values.date) {
    errors.date = "La fecha es requerida";
  } else if (new Date(values.date) < new Date()) {
    errors.date = "La fecha debe ser futura";
  }

  if (!values.time) {
    errors.time = "El horario es requerido";
  }

  if (!values.guests || values.guests < 1 || values.guests > 10) {
    errors.guests = "Ingresa entre 1 y 10 comensales";
  }

  if (!values.occasion) {
    errors.occasion = "Selecciona una ocasión";
  }

  return errors;
};
