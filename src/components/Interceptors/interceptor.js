// ======================================================
// axiosClient.js
// Centralized Axios instance for API communication.
// Handles:
// 1. Base configuration (baseURL, headers)
// 2. Request interceptor → attach auth token
// 3. Response interceptor → global error handling
// ======================================================

import axios from "axios";

const axiosClient = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});


// ---------- Request Interceptor (Attach Auth Token) ----------
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


// ---------- Response Interceptor (Global Error Handling) ----------
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      alert("Session expired. Please login again.");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);


export default axiosClient;