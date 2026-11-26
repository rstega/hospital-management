const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export const fetchDoctors = () => request("/doctors");
export const createDoctor = (body) =>
  request("/doctors", { method: "POST", body: JSON.stringify(body) });
export const fetchAppointments = () => request("/appointments");
export const createAppointment = (body) =>
  request("/appointments", { method: "POST", body: JSON.stringify(body) });
export const cancelAppointment = (id) =>
  request(`/appointments/${id}/cancel`, { method: "PATCH" });