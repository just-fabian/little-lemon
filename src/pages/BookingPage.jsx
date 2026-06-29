import { useState, useReducer, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import BookingForm from "../components/BookingForm";
import { fetchAPI, submitAPI } from "../utils/api";

const initializeTimes = () => {
  const today = new Date().toISOString().split("T")[0];
  return fetchAPI(today);
};

const timesReducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      return fetchAPI(action.date);
    default:
      return state;
  }
};

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(
    timesReducer,
    [],
    initializeTimes,
  );
  const navigate = useNavigate();

  const updateTimes = useCallback((date) => {
    dispatch({ type: "UPDATE_TIMES", date });
  }, []);

  const submitForm = useCallback(
    (formData) => {
      const success = submitAPI(formData);
      if (success) {
        navigate("/confirmation", { state: formData });
      }
    },
    [navigate],
  );

  return (
    <section aria-label="Reserva de mesa">
      <h1>Reserva tu mesa</h1>
      <BookingForm
        availableTimes={availableTimes}
        updateTimes={updateTimes}
        submitForm={submitForm}
      />
    </section>
  );
}

export default BookingPage;
