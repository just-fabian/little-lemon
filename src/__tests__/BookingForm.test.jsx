import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import BookingForm from '../components/BookingForm'

/* ---- Props por defecto ---- */
const defaultProps = {
  availableTimes: ['17:00', '18:00', '19:00', '20:00'],
  updateTimes: vi.fn(),
  submitForm: vi.fn(),
}

/* Helper: fecha válida = mañana */
const getTomorrow = () => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
}

/* Helper: render con router */
const renderForm = (props = {}) =>
  render(
    <MemoryRouter>
      <BookingForm {...defaultProps} {...props} />
    </MemoryRouter>
  )

/* =============================================
   RENDERIZADO
   ============================================= */
describe('BookingForm — renderizado', () => {
  it('muestra el heading del formulario', () => {
    renderForm()
    expect(screen.getByRole('heading', { name: /detalles de la reserva/i })).toBeInTheDocument()
  })

  it('renderiza todos los campos obligatorios', () => {
    renderForm()
    expect(screen.getByLabelText(/fecha/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/horario/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/comensales/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/ocasión/i)).toBeInTheDocument()
  })

  it('renderiza el campo opcional de peticiones', () => {
    renderForm()
    expect(screen.getByLabelText(/peticiones especiales/i)).toBeInTheDocument()
  })

  it('muestra el botón de submit', () => {
    renderForm()
    expect(
      screen.getByRole('button', { name: /confirmar reserva/i })
    ).toBeInTheDocument()
  })
})

/* =============================================
   ACCESIBILIDAD
   ============================================= */
describe('BookingForm — accesibilidad', () => {
  it('el formulario tiene aria-label', () => {
    renderForm()
    expect(
      screen.getByRole('form', { name: /formulario de reserva/i })
    ).toBeInTheDocument()
  })

  it('los campos requeridos tienen aria-required="true"', () => {
    renderForm()
    expect(screen.getByLabelText(/fecha/i)).toHaveAttribute('aria-required', 'true')
    expect(screen.getByLabelText(/horario/i)).toHaveAttribute('aria-required', 'true')
    expect(screen.getByLabelText(/comensales/i)).toHaveAttribute('aria-required', 'true')
    expect(screen.getByLabelText(/ocasión/i)).toHaveAttribute('aria-required', 'true')
  })

  it('los campos sin error tienen aria-invalid="false"', () => {
    renderForm()
    expect(screen.getByLabelText(/fecha/i)).toHaveAttribute('aria-invalid', 'false')
  })

  it('los horarios disponibles aparecen como opciones del select', () => {
    renderForm()
    const select = screen.getByLabelText(/horario/i)
    defaultProps.availableTimes.forEach((t) => {
      expect(select).toContainElement(screen.getByRole('option', { name: `${t} hrs` }))
    })
  })
})

/* =============================================
   VALIDACIÓN AL SUBMIT
   ============================================= */
describe('BookingForm — validación al submit', () => {
  beforeEach(() => {
    defaultProps.submitForm.mockClear()
    defaultProps.updateTimes.mockClear()
  })

  it('muestra errores si se intenta enviar el formulario vacío', async () => {
    renderForm()
    fireEvent.click(screen.getByRole('button', { name: /confirmar reserva/i }))

    await waitFor(() => {
      expect(screen.getByText(/la fecha es requerida/i)).toBeInTheDocument()
      expect(screen.getByText(/el horario es requerido/i)).toBeInTheDocument()
      expect(screen.getByText(/selecciona una ocasión/i)).toBeInTheDocument()
    })
  })

  it('NO llama a submitForm si hay errores de validación', async () => {
    renderForm()
    fireEvent.click(screen.getByRole('button', { name: /confirmar reserva/i }))
    await waitFor(() => {
      expect(defaultProps.submitForm).not.toHaveBeenCalled()
    })
  })

  it('marca campos inválidos con aria-invalid="true" al submit', async () => {
    renderForm()
    fireEvent.click(screen.getByRole('button', { name: /confirmar reserva/i }))
    await waitFor(() => {
      expect(screen.getByLabelText(/fecha/i)).toHaveAttribute('aria-invalid', 'true')
    })
  })

  it('llama a submitForm con los datos correctos cuando el form es válido', async () => {
    renderForm()
    const tomorrow = getTomorrow()

    fireEvent.change(screen.getByLabelText(/fecha/i),      { target: { value: tomorrow } })
    fireEvent.change(screen.getByLabelText(/horario/i),    { target: { value: '18:00' } })
    fireEvent.change(screen.getByLabelText(/comensales/i), { target: { value: '2' } })
    fireEvent.change(screen.getByLabelText(/ocasión/i),    { target: { value: 'birthday' } })

    fireEvent.click(screen.getByRole('button', { name: /confirmar reserva/i }))

    await waitFor(() => {
      expect(defaultProps.submitForm).toHaveBeenCalledTimes(1)
      expect(defaultProps.submitForm).toHaveBeenCalledWith(
        expect.objectContaining({
          date:     tomorrow,
          time:     '18:00',
          guests:   '2',
          occasion: 'birthday',
        })
      )
    })
  })
})

/* =============================================
   VALIDACIÓN EN TIEMPO REAL (blur)
   ============================================= */
describe('BookingForm — validación en blur', () => {
  it('muestra error de fecha al perder foco con campo vacío', async () => {
    renderForm()
    const dateInput = screen.getByLabelText(/fecha/i)
    fireEvent.focus(dateInput)
    fireEvent.blur(dateInput)
    await waitFor(() => {
      expect(screen.getByText(/la fecha es requerida/i)).toBeInTheDocument()
    })
  })

  it('no muestra error antes de tocar el campo', () => {
    renderForm()
    expect(screen.queryByText(/la fecha es requerida/i)).not.toBeInTheDocument()
  })
})

/* =============================================
   INTERACCIÓN CON updateTimes
   ============================================= */
describe('BookingForm — updateTimes', () => {
  it('llama a updateTimes cuando cambia la fecha', () => {
    renderForm()
    const tomorrow = getTomorrow()
    fireEvent.change(screen.getByLabelText(/fecha/i), {
      target: { value: tomorrow },
    })
    expect(defaultProps.updateTimes).toHaveBeenCalledWith(tomorrow)
  })

  it('muestra mensaje cuando no hay horarios disponibles', () => {
    renderForm({ availableTimes: [] })
    expect(
      screen.getByRole('option', { name: /selecciona una fecha primero/i })
    ).toBeInTheDocument()
  })
})

/* =============================================
   CAMPO DE PETICIONES ESPECIALES
   ============================================= */
describe('BookingForm — peticiones especiales', () => {
  it('muestra el contador de caracteres restantes', () => {
    renderForm()
    expect(screen.getByText(/300 restantes/i)).toBeInTheDocument()
  })

  it('actualiza el contador al escribir', async () => {
    renderForm()
    const textarea = screen.getByLabelText(/peticiones especiales/i)
    await userEvent.type(textarea, 'Hola')
    expect(screen.getByText(/296 restantes/i)).toBeInTheDocument()
  })
})
