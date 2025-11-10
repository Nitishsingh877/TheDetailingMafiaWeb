import axios from 'axios';

const reviewInstance = axios.create({
  baseURL: 'http://localhost:8080/api/reviews',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

reviewInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default reviewInstance;
