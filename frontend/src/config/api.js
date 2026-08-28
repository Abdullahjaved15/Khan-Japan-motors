import axios from 'axios';
import { auth } from './firebase';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 30000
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
