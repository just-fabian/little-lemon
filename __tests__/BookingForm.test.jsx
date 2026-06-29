import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import BookingForm from "../components/BookingForm";

const mockProps = {
  availableTimes: ["17:00", "18:00", "19:00"],
  updateTimes: vi.fn(),
  submitForm: vi.fn(),
};

describe("BookingForm", () => {
  it("renderiza el formulario correctamente", () => {
    render(<BookingForm {...mockProps} />);
    expect(screen.getByLabelText(/fecha/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/horario/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/comensales/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/ocasión/i)).toBeInTheDocument();
  });

  it("muestra errores si se envía vacío", async () => {
    render(<BookingForm {...mockProps} />);
    fireEvent.click(screen.getByRole("button", { name: /reservar/i }));
    expect(await screen.findByText(/fecha es requerida/i)).toBeInTheDocument();
  });

  it("llama submitForm con datos válidos", async () => {
    render(<BookingForm {...mockProps} />);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString().split("T")[0];

    fireEvent.change(screen.getByLabelText(/fecha/i), {
      target: { value: dateStr },
    });
    fireEvent.change(screen.getByLabelText(/horario/i), {
      target: { value: "18:00" },
    });
    fireEvent.change(screen.getByLabelText(/comensales/i), {
      target: { value: "2" },
    });
    fireEvent.change(screen.getByLabelText(/ocasión/i), {
      target: { value: "birthday" },
    });
    fireEvent.click(screen.getByRole("button", { name: /reservar/i }));

    expect(mockProps.submitForm).toHaveBeenCalledWith({
      date: dateStr,
      time: "18:00",
      guests: "2",
      occasion: "birthday",
    });
  });

  it("los horarios disponibles se muestran como opciones", () => {
    render(<BookingForm {...mockProps} />);
    expect(screen.getByRole("option", { name: "17:00" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "18:00" })).toBeInTheDocument();
  });
});
