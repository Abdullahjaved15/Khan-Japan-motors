import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPhoneNumber,
  RecaptchaVerifier,
  signOut, 
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBHJTsjtulC7wuK1C2lCPiFFXN4IwDKpHQ",
  authDomain: "khanjapanmotors.firebaseapp.com",
  projectId: "khanjapanmotors",
  storageBucket: "khanjapanmotors.firebasestorage.app",
  messagingSenderId: "33924037397",
  appId: "1:33924037397:web:b93d00e025df622a0ac71c",
  measurementId: "G-HGSSYNESR5"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
auth.useDeviceLanguage(); // Adapt language for SMS and Recaptcha

export const googleProvider = new GoogleAuthProvider();
export {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  signOut, 
  onAuthStateChanged,
  updateProfile
};
export default app;
