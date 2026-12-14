import axios from 'axios';

    const api = axios.create({
      baseURL: import.meta.env.VITE_API_URL || '/api',
      timeout: 10000,
    });

    // REQUEST INTERCEPTOR: attach JWT to every outgoing request automatically
    api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });

    // RESPONSE INTERCEPTOR: central place to react to 401 (expired token)
    api.interceptors.response.use(
      (res) => res,
      (err) => {
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(err);
      }
    );

    export default api;
