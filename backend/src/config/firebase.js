import admin from 'firebase-admin';
import dotenv from 'dotenv';
dotenv.config();

try {
  if (!admin.apps.length) {
    admin.initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID || 'khanjapanmotors'
    });
    console.log('[Firebase Admin] Initialized successfully with project ID');
  }
} catch (err) {
  console.warn('[Firebase Admin Warning] Running in fallback mode:', err.message);
}

export default admin;
