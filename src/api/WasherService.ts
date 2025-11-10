import axios from 'axios';

const washerServiceAxios = axios.create({
  baseURL: 'http://localhost:8080/api/washer', 
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

washerServiceAxios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
   // console.log("api me " + token);
    
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default washerServiceAxios;
