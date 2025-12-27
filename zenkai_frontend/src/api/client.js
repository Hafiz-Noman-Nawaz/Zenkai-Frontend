import axios from 'axios';

// Create an Axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Your Backend URL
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
  const token = localStorage.getItem('zenkai_token');
  // We use a direct axios call here to ensure headers are set correctly for files
  return axios.post('http://localhost:5000/api/products', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token}`,
    },
  });
};

export default api;