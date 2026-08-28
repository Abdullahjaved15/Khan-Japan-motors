import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  auth,
  googleProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  signOut,
  onAuthStateChanged,
  updateProfile as fbUpdateProfile
} from '../config/firebase';
import api from '../config/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [mongoUser, setMongoUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // Sync with MongoDB backend whenever Firebase user changes
  const syncWithBackend = async (firebaseUser, extraData = {}) => {
    if (!firebaseUser) {
      // Check if admin passcode login is active in localStorage
      const storedAdmin = localStorage.getItem('kjm_admin_session');
      if (storedAdmin) {
        try {
          const parsed = JSON.parse(storedAdmin);
          setMongoUser(parsed.user);
          setIsAdmin(true);
          setLoading(false);
          return;
        } catch (e) {
          localStorage.removeItem('kjm_admin_session');
        }
      }
      setMongoUser(null);
      setIsAdmin(false);
      setLoading(false);
      return;
    }

    try {
      const email = firebaseUser.email || (firebaseUser.phoneNumber ? `${firebaseUser.phoneNumber.replace(/[^0-9]/g, '')}@phone.khanjapan.com` : 'buyer@khanjapan.com');
      const response = await api.post('/auth/sync', {
        firebaseUid: firebaseUser.uid,
        email,
        name: extraData.name || firebaseUser.displayName || (firebaseUser.phoneNumber ? `Customer (${firebaseUser.phoneNumber})` : email.split('@')[0]),
        phone: extraData.phone || firebaseUser.phoneNumber || '',
        avatar: firebaseUser.photoURL || ''
      });

      if (response.data.success) {
        const userObj = response.data.data.user;
        setMongoUser(userObj);
        setIsAdmin(userObj.role === 'admin');
        if (response.data.data.token) {
          localStorage.setItem('kjm_auth_token', response.data.data.token);
        }
      }
    } catch (err) {
      console.error('[Auth Sync Error]', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      await syncWithBackend(user);
    });
    return unsubscribe;
  }, []);

  // Customer Login with Email
  const loginWithEmail = async (email, password) => {
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      await syncWithBackend(result.user);
      return { success: true, user: result.user };
    } catch (error) {
      setLoading(false);
      return { success: false, message: error.message };
    }
  };

  // Customer Signup with Email
  const signupWithEmail = async (name, email, password, phone = '') => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      if (name) {
        await fbUpdateProfile(result.user, { displayName: name });
      }
      await syncWithBackend(result.user, { name, phone });
      return { success: true, user: result.user };
    } catch (error) {
      setLoading(false);
      return { success: false, message: error.message };
    }
  };

  // Google Login
  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await syncWithBackend(result.user);
      return { success: true, user: result.user };
    } catch (error) {
      setLoading(false);
      return { success: false, message: error.message };
    }
  };

  // Setup reCAPTCHA for Phone OTP
  const setupRecaptcha = (containerId = 'recaptcha-container') => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
        size: 'invisible',
        callback: () => {
          // reCAPTCHA solved
        },
        'expired-callback': () => {
          if (window.recaptchaVerifier) {
            window.recaptchaVerifier.clear();
            window.recaptchaVerifier = null;
          }
        }
      });
    }
    return window.recaptchaVerifier;
  };

  // Send Phone OTP SMS
  const sendPhoneOtp = async (phoneNumber, containerId = 'recaptcha-container') => {
    try {
      const appVerifier = setupRecaptcha(containerId);
      const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+92${phoneNumber.replace(/^0/, '')}`;
      const confirmationResult = await signInWithPhoneNumber(auth, formattedPhone, appVerifier);
      return { success: true, confirmationResult };
    } catch (error) {
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
      return { success: false, message: error.message };
    }
  };

  // Verify Phone OTP SMS code
  const verifyPhoneOtp = async (confirmationResult, otpCode, name = '') => {
    setLoading(true);
    try {
      const result = await confirmationResult.confirm(otpCode);
      if (name) {
        await fbUpdateProfile(result.user, { displayName: name });
      }
      await syncWithBackend(result.user, { name, phone: result.user.phoneNumber });
      return { success: true, user: result.user };
    } catch (error) {
      setLoading(false);
      return { success: false, message: error.message };
    }
  };

  // Admin Secret Passcode Login
  const adminSecretLogin = async (passcode, email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/admin-secret-login', { passcode, email, password });
      if (res.data.success) {
        const { user, token } = res.data.data;
        setMongoUser(user);
        setIsAdmin(true);
        localStorage.setItem('kjm_auth_token', token);
        localStorage.setItem('kjm_admin_key', passcode || 'khanjapan_admin_passcode_sahiwal');
        localStorage.setItem('kjm_admin_session', JSON.stringify({ user, token }));
        setLoading(false);
        return { success: true, user };
      }
      setLoading(false);
      return { success: false, message: 'Invalid Admin credentials' };
    } catch (error) {
      setLoading(false);
      return { success: false, message: error.response?.data?.message || error.message };
    }
  };

  // Logout
  const logout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn('Firebase signout error:', e);
    }
    localStorage.removeItem('kjm_auth_token');
    localStorage.removeItem('kjm_admin_key');
    localStorage.removeItem('kjm_admin_session');
    setCurrentUser(null);
    setMongoUser(null);
    setIsAdmin(false);
  };

  // Update Profile
  const updateUserProfile = async (data) => {
    try {
      const res = await api.put('/auth/profile', data);
      if (res.data.success) {
        setMongoUser(res.data.data);
        return { success: true };
      }
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const value = {
    currentUser,
    mongoUser,
    loading,
    isAdmin,
    loginWithEmail,
    signupWithEmail,
    loginWithGoogle,
    sendPhoneOtp,
    verifyPhoneOtp,
    adminSecretLogin,
    logout,
    updateUserProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
