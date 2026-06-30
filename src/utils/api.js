/**
 * API utilities — Little Lemon Booking
 *
 * Simula la API que provee el curso de Meta/Coursera.
 * fetchAPI y submitAPI son las funciones requeridas por el capstone.
 */

const ALL_SLOTS = ['17:00', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '22:00']

/**
 * fetchAPI
 * Retorna horarios disponibles para una fecha dada.
 * Usa la fecha como seed para generar resultados
 * deterministas pero variables entre días.
 *
 * @param {string} date - Fecha en formato YYYY-MM-DD
 * @returns {string[]} - Array de horarios disponibles en formato HH:MM
 */
export const fetchAPI = (date) => {
  if (!date) return []

  const d    = new Date(date)
  const seed = d.getDate() + d.getMonth() * 31

  // Filtrar slots usando el seed para consistencia
  return ALL_SLOTS.filter((_, index) => (seed + index * 3) % 3 !== 0)
}

/**
 * submitAPI
 * Envía los datos de la reserva.
 * En producción esto haría un POST al backend.
 *
 * @param {Object} formData - Datos del formulario validado
 * @param {string} formData.date
 * @param {string} formData.time
 * @param {number} formData.guests
 * @param {string} formData.occasion
 * @param {string} [formData.specialRequests]
 * @returns {boolean} - true si la reserva fue exitosa
 */
export const submitAPI = (formData) => {
  // Simula éxito siempre en el entorno del curso
  console.info('[Little Lemon] Booking submitted:', formData)
  return true
}
