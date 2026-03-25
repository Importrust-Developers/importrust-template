import axios from 'axios';
import Cookies from 'js-cookie';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  const loggedInUser = Cookies.get('user');
  const language = Cookies.get('language') || 'pt';

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
    config.headers['X-Language'] = language;

    if (loggedInUser) {
      try {
        const userId = JSON.parse(loggedInUser).ID;
        config.headers['X-User-ID'] = userId;
      } catch (e) {
        // ignore parse error
      }
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('token');
      Cookies.remove('user');
      Cookies.remove('language');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
