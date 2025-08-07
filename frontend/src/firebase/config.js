// Firebase configuration for frontend
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAj5FNFueRAHpqhZxwo9vOZz7p8ZFt3_vo",
  authDomain: "chefhub-cfc3a.firebaseapp.com",
  projectId: "chefhub-cfc3a",
  storageBucket: "chefhub-cfc3a.firebasestorage.app",
  messagingSenderId: "62076740341",
  appId: "1:62076740341:web:fa072a8f7d45c0126a1bbc",
  measurementId: "G-6HNS3H25JD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export default app;
