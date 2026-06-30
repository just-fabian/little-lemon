import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import ConfirmationPage from '../pages/ConfirmationPage'

/**
 * Helper para renderizar ConfirmationPage con un state
 * de navegación simulado (igual a como llega desde BookingPage).
 */
const renderWithState = (state) =>
  render(
    <MemoryRouter
      initialEntries={[{ pathname: '/confirmation', state }]}
    >
      <Routes>
        <Route path="/confirmation" element={<ConfirmationPage />} />
        <Route path="/booking" element={<div>Booking Page</div>} />
      </Routes>
    </MemoryRouter>
  )

const validBooking = {
  date: '2026-08-15',
  time: '19:00',
  guests: '4',
  occasion: 'birthday',
}

describe('ConfirmationPage', () => {
  it('muestra el título de confirmación', () => {
    renderWithState(validBooking)
    expect(
      screen.getByRole('heading', { name: /reserva confirmada/i })
    ).toBeInTheDocument()
  })

  it('muestra el horario de la reserva', () => {
    renderWithState(validBooking)
    expect(screen.getByText(/19:00 hrs/i)).toBeInTheDocument()
  })

  it('muestra el número correcto de comensales (plural)', () => {
    renderWithState(validBooking)
    expect(screen.getByText(/4 personas/i)).toBeInTheDocument()
  })

  it('muestra "persona" en singular cuando guests es 1', () => {
    renderWithState({ ...validBooking, guests: '1' })
    expect(screen.getByText(/1 persona\b/i)).toBeInTheDocument()
  })

  it('traduce la ocasión a su label en español', () => {
    renderWithState(validBooking)
    expect(screen.getByText('Cumpleaños')).toBeInTheDocument()
  })

  it('redirige a /booking si no hay state (acceso directo a la URL)', () => {
    renderWithState(undefined)
    expect(screen.getByText(/booking page/i)).toBeInTheDocument()
  })

  it('muestra los botones de acción', () => {
    renderWithState(validBooking)
    // El nombre accesible viene del aria-label, no del texto visible
    expect(
      screen.getByRole('link', { name: /volver a la página de inicio/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /hacer otra reserva/i })
    ).toBeInTheDocument()
  })

  it('muestra la dirección del restaurante', () => {
    renderWithState(validBooking)
    expect(screen.getByText(/123 W Madison St/i)).toBeInTheDocument()
  })
})
