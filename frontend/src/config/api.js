import axios from 'axios';
import { auth } from './firebase';

const getBaseURL = () => {
  // 1. If explicit env variable is set
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL.replace(/\/+$/, '');
  }
  // 2. If running in production (e.g. Vercel), fallback to the live Render backend
  if (typeof window !== 'undefined' && !window.location.hostname.includes('localhost')) {
    return 'https://khan-japan-motors.onrender.com/api';
  }
  // 3. In local dev, use Vite proxy /api (or http://localhost:5001/api)
  return '/api';
};

const api = axios.create({
  baseURL: getBaseURL(),
  timeout: 35000
});

// Interceptor to inject Token & Admin passcode if present
api.interceptors.request.use(async (config) => {
  try {
    // Check if Firebase user is logged in
    const currentUser = auth.currentUser;
    if (currentUser) {
      const idToken = await currentUser.getIdToken();
      config.headers.Authorization = `Bearer ${idToken}`;
    } else {
      // Check local storage for admin token or custom token
      const storedToken = localStorage.getItem('kjm_auth_token');
      if (storedToken) {
        config.headers.Authorization = `Bearer ${storedToken}`;
      }
    }

    // Check if secret admin passcode is active
    const adminKey = localStorage.getItem('kjm_admin_key');
    if (adminKey) {
      config.headers['x-admin-key'] = adminKey;
    }
  } catch (err) {
    console.warn('Could not attach auth header:', err);
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
