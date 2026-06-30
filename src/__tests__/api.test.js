import { describe, it, expect, vi, afterEach } from 'vitest'
import { fetchAPI, submitAPI } from '../utils/api'

describe('fetchAPI', () => {
  it('retorna un array', () => {
    const times = fetchAPI('2026-07-15')
    expect(Array.isArray(times)).toBe(true)
  })

  it('retorna un array vacío si no se pasa fecha', () => {
    expect(fetchAPI()).toEqual([])
    expect(fetchAPI('')).toEqual([])
  })

  it('todos los horarios tienen formato HH:MM', () => {
    const times = fetchAPI('2026-07-15')
    times.forEach((t) => {
      expect(t).toMatch(/^\d{2}:\d{2}$/)
    })
  })

  it('retorna resultados consistentes (deterministas) para la misma fecha', () => {
    const first  = fetchAPI('2026-08-01')
    const second = fetchAPI('2026-08-01')
    expect(first).toEqual(second)
  })

  it('retorna al menos un horario disponible', () => {
    const times = fetchAPI('2026-07-01')
    expect(times.length).toBeGreaterThan(0)
  })

  it('puede retornar diferentes horarios para diferentes fechas', () => {
    const day1 = fetchAPI('2026-07-01')
    const day2 = fetchAPI('2026-07-15')
    // No necesariamente son diferentes, pero ambos deben ser arrays válidos
    expect(Array.isArray(day1)).toBe(true)
    expect(Array.isArray(day2)).toBe(true)
  })
})

describe('submitAPI', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('retorna true para un booking válido', () => {
    const result = submitAPI({
      date: '2026-07-15',
      time: '18:00',
      guests: 2,
      occasion: 'birthday',
    })
    expect(result).toBe(true)
  })

  it('hace log de la información enviada', () => {
    const spy = vi.spyOn(console, 'info').mockImplementation(() => {})
    const data = { date: '2026-07-15', time: '19:00', guests: 4, occasion: 'business' }
    submitAPI(data)
    expect(spy).toHaveBeenCalledWith('[Little Lemon] Booking submitted:', data)
  })
})
