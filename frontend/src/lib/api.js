import axios from "axios";

export const TOKEN_KEY = "colillas_token";
export const USER_KEY = "colillas_user";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url ?? "";
    const isLoginRequest = url.includes("/auth/login");

    if (status === 401 && !isLoginRequest) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      if (window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }

    return Promise.reject(error);
  }
);

export function getApiErrorMessage(error) {
  const data = error.response?.data;

  if (data?.detalles) {
    const details = Object.values(data.detalles);
    if (details.length > 0) {
      return String(details[0]);
    }
  }

  if (data?.message) {
    return data.message;
  }

  if (error.code === "ECONNABORTED") {
    return "El servidor tardó demasiado en responder. Intente nuevamente.";
  }

  if (!error.response) {
    return "No se pudo conectar con el servidor. Verifique que el backend esté en ejecución.";
  }

  return "Ocurrió un error inesperado. Intente nuevamente.";
}

export default api;
