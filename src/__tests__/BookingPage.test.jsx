import { describe, it, expect } from 'vitest'
import { timesReducer, initializeTimes } from '../pages/BookingPage'
import { fetchAPI } from '../utils/api'

/**
 * Tests del reducer puro usado por useReducer en BookingPage.
 * Se exporta por separado precisamente para poder testearlo
 * de forma aislada, sin necesidad de renderizar el componente.
 */
describe('timesReducer', () => {
  it('retorna el mismo estado para una acción desconocida', () => {
    const state = ['17:00', '18:00']
    const result = timesReducer(state, { type: 'UNKNOWN_ACTION' })
    expect(result).toBe(state)
  })

  it('actualiza los horarios al recibir UPDATE_TIMES', () => {
    const state = []
    const result = timesReducer(state, {
      type: 'UPDATE_TIMES',
      date: '2026-07-15',
    })
    expect(result).toEqual(fetchAPI('2026-07-15'))
  })

  it('retorna un array (nunca undefined o null)', () => {
    const result = timesReducer([], { type: 'UPDATE_TIMES', date: '2026-08-01' })
    expect(Array.isArray(result)).toBe(true)
  })
})

describe('initializeTimes', () => {
  it('retorna un array de horarios para la fecha de hoy', () => {
    const times = initializeTimes()
    expect(Array.isArray(times)).toBe(true)
  })

  it('coincide con fetchAPI llamado con la fecha de hoy', () => {
    const today = new Date().toISOString().split('T')[0]
    expect(initializeTimes()).toEqual(fetchAPI(today))
  })
})
