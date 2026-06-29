import { describe, it, expect } from "vitest";
import { fetchAPI, submitAPI } from "../utils/api";

describe("fetchAPI", () => {
  it("retorna un array de horarios para una fecha válida", () => {
    const times = fetchAPI("2024-12-25");
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  it("retorna horarios en formato HH:MM", () => {
    const times = fetchAPI("2024-12-25");
    times.forEach((t) => expect(t).toMatch(/^\d{2}:\d{2}$/));
  });
});

describe("submitAPI", () => {
  it("retorna true para un booking válido", () => {
    const result = submitAPI({
      date: "2024-12-25",
      time: "18:00",
      guests: 2,
      occasion: "birthday",
    });
    expect(result).toBe(true);
  });
});
