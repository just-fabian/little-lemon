import { describe, it, expect } from 'vitest'
import { validateBookingForm, isFormValid } from '../utils/validation'

const getTomorrow = () => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
}

const getYesterday = () => {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().split('T')[0]
}

const validValues = () => ({
  date: getTomorrow(),
  time: '18:00',
  guests: '2',
  occasion: 'birthday',
  specialRequests: '',
})

/* =============================================
   FECHA
   ============================================= */
describe('validateBookingForm — fecha', () => {
  it('retorna error si la fecha está vacía', () => {
    const errors = validateBookingForm({ ...validValues(), date: '' })
    expect(errors.date).toBe('La fecha es requerida')
  })

  it('retorna error si la fecha es en el pasado', () => {
    const errors = validateBookingForm({ ...validValues(), date: getYesterday() })
    expect(errors.date).toMatch(/hoy o posterior/i)
  })

  it('no retorna error si la fecha es hoy', () => {
    const today = new Date().toISOString().split('T')[0]
    const errors = validateBookingForm({ ...validValues(), date: today })
    expect(errors.date).toBeUndefined()
  })

  it('no retorna error con una fecha futura válida', () => {
    const errors = validateBookingForm(validValues())
    expect(errors.date).toBeUndefined()
  })
})

/* =============================================
   HORARIO
   ============================================= */
describe('validateBookingForm — horario', () => {
  it('retorna error si el horario está vacío', () => {
    const errors = validateBookingForm({ ...validValues(), time: '' })
    expect(errors.time).toBe('El horario es requerido')
  })

  it('no retorna error con un horario válido', () => {
    const errors = validateBookingForm(validValues())
    expect(errors.time).toBeUndefined()
  })
})

/* =============================================
   COMENSALES
   ============================================= */
describe('validateBookingForm — comensales', () => {
  it('retorna error si está vacío', () => {
    const errors = validateBookingForm({ ...validValues(), guests: '' })
    expect(errors.guests).toMatch(/requerido/i)
  })

  it('retorna error si es menor a 1', () => {
    const errors = validateBookingForm({ ...validValues(), guests: '0' })
    expect(errors.guests).toMatch(/mínimo 1/i)
  })

  it('retorna error si es mayor a 10', () => {
    const errors = validateBookingForm({ ...validValues(), guests: '11' })
    expect(errors.guests).toMatch(/máximo 10/i)
  })

  it('retorna error si no es un número entero', () => {
    const errors = validateBookingForm({ ...validValues(), guests: '2.5' })
    expect(errors.guests).toMatch(/número entero/i)
  })

  it('retorna error si no es un número válido', () => {
    const errors = validateBookingForm({ ...validValues(), guests: 'abc' })
    expect(errors.guests).toMatch(/número válido/i)
  })

  it('acepta el límite máximo de 10', () => {
    const errors = validateBookingForm({ ...validValues(), guests: '10' })
    expect(errors.guests).toBeUndefined()
  })

  it('acepta el límite mínimo de 1', () => {
    const errors = validateBookingForm({ ...validValues(), guests: '1' })
    expect(errors.guests).toBeUndefined()
  })
})

/* =============================================
   OCASIÓN
   ============================================= */
describe('validateBookingForm — ocasión', () => {
  it('retorna error si no se selecciona ocasión', () => {
    const errors = validateBookingForm({ ...validValues(), occasion: '' })
    expect(errors.occasion).toMatch(/selecciona una ocasión/i)
  })

  it('retorna error si la ocasión no es válida', () => {
    const errors = validateBookingForm({ ...validValues(), occasion: 'invalid-value' })
    expect(errors.occasion).toMatch(/no válida/i)
  })

  it('acepta todas las ocasiones válidas', () => {
    const valid = ['birthday', 'anniversary', 'business', 'other']
    valid.forEach((occasion) => {
      const errors = validateBookingForm({ ...validValues(), occasion })
      expect(errors.occasion).toBeUndefined()
    })
  })
})

/* =============================================
   PETICIONES ESPECIALES (opcional)
   ============================================= */
describe('validateBookingForm — peticiones especiales', () => {
  it('no es obligatorio', () => {
    const errors = validateBookingForm({ ...validValues(), specialRequests: undefined })
    expect(errors.specialRequests).toBeUndefined()
  })

  it('retorna error si excede 300 caracteres', () => {
    const longText = 'a'.repeat(301)
    const errors = validateBookingForm({ ...validValues(), specialRequests: longText })
    expect(errors.specialRequests).toMatch(/300 caracteres/i)
  })

  it('acepta exactamente 300 caracteres', () => {
    const text = 'a'.repeat(300)
    const errors = validateBookingForm({ ...validValues(), specialRequests: text })
    expect(errors.specialRequests).toBeUndefined()
  })
})

/* =============================================
   isFormValid — helper
   ============================================= */
describe('isFormValid', () => {
  it('retorna true cuando todos los campos son válidos', () => {
    expect(isFormValid(validValues())).toBe(true)
  })

  it('retorna false cuando hay al menos un campo inválido', () => {
    expect(isFormValid({ ...validValues(), date: '' })).toBe(false)
  })

  it('retorna false con el formulario completamente vacío', () => {
    expect(
      isFormValid({ date: '', time: '', guests: '', occasion: '', specialRequests: '' })
    ).toBe(false)
  })
})
