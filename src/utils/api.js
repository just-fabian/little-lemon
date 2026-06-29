export const fetchAPI = (date) => {
  const slots = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
  const seed = new Date(date).getDate();
  return slots.filter((_, i) => (seed + i) % 2 === 0);
};

export const submitAPI = (formData) => {
  console.log("Booking submitted:", formData);
  return true;
};
