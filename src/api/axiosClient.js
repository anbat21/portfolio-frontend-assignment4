import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_URL ||
  "https://portfolio-backend-assignment4.onrender.com/api";

const axiosClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json"
  }
});

// Attach JWT token (if present) to protected requests
axiosClient.interceptors.request.use(
  (config) => {
    try {
      const stored = localStorage.getItem("auth");
      if (stored) {
        const { token } = JSON.parse(stored);
        if (token) {
          config.headers = config.headers || {};
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (e) {
      console.warn("Failed to read auth token from storage", e);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error);
    return Promise.reject(error);
  }
);

export default axiosClient;
