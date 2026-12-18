import axios from "axios";

const api = axios.create({
  // TODO: Replace with production API origin after domain/server purchase.
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/",
  timeout: 20000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("nava-access");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && original && !original._retry) {
      original._retry = true;
      const refresh = localStorage.getItem("nava-refresh");
      if (refresh) {
        try {
          const result = await axios.post(`${api.defaults.baseURL}auth/token/refresh/`, { refresh });
          localStorage.setItem("nava-access", result.data.access);
          original.headers.Authorization = `Bearer ${result.data.access}`;
          return api(original);
        } catch {
          localStorage.removeItem("nava-access");
          localStorage.removeItem("nava-refresh");
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
