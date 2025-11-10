import axios from 'axios';

const bookingServiceAxios = axios.create({
  baseURL: 'http://localhost:8080/api/order', 
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

bookingServiceAxios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default bookingServiceAxios;
