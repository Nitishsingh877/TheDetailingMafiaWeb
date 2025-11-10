import axios from 'axios';

const paymentsService = axios.create({
  baseURL: 'http://localhost:8080/api/payments', 
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

paymentsService.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default paymentsService;
