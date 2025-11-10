import axios from 'axios';

const carServiceAxios = axios.create({
  baseURL: 'http://localhost:8080/api/cars', 
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

carServiceAxios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default carServiceAxios;
