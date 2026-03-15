import axios from 'axios';

const API = axios.create({
  baseURL: 'https://bootcam-api-4hmt.onrender.com/api/v1',
});

// Attach token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
