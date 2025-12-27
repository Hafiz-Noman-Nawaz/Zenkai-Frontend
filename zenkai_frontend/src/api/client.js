import axios from 'axios';

// 1. Define the Base URL dynamically
// If we are on Vercel, use the Env Variable. If on Laptop, use Localhost.
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create an Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor: Attach Token to every request if logged in
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('zenkai_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Helper for multipart/form-data requests (Image Uploads)
export const uploadImage = async (formData) => {
  // We use the 'api' instance here so it AUTOMATICALLY uses the correct BASE_URL
  // No need to type the full URL again.
  return api.post('/products', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      // Authorization token is already handled by the interceptor above!
    },
  });
};

export default api;