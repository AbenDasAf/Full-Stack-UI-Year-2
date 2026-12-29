import axios from "axios";

const API_URL = "https://dummyjson.com";


export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);


export const loginUser = async (username, password) => {
  const response = await apiClient.post("/auth/login", {
    username,
    password,
    expiresInMins: 60,
  });
  return response.data;
};


export const getCurrentUser = async () => {
  const response = await apiClient.get("/auth/me");
  return response.data;
};

// POST https://dummyjson.com
export const registerUser = async (userData) => {
  const response = await apiClient.post("/users/add", userData);
  return response.data;
};





