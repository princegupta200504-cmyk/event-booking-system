import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://event-booking-system-w1t4.onrender.com/api",
  headers: { "Content-Type": "application/json" },
});

API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  if (user?.token) req.headers.Authorization = `Bearer ${user.token}`;
  return req;
});

export default API;
