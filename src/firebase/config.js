import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// ⚠️ REPLACE with your Firebase project config from:
// Firebase Console → Project Settings → General → Your apps → Firebase SDK snippet
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Detect if the config still has placeholder values (demo mode)
export const IS_DEMO_MODE = firebaseConfig.projectId === "sevasync-demo";

let app, auth, db;

if (!IS_DEMO_MODE) {
  // Real Firebase mode
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} else {
  // Demo mode — mock Firebase so the app doesn't crash
  console.warn('⚠️ SevaSync running in DEMO MODE. Replace Firebase config in src/firebase/config.js with your real config.');
  app = null;
  auth = null;
  db = null;
}

export { auth, db };
export default app;
