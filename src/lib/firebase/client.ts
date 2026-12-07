import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { browser } from '$app/environment';
import { env } from '$env/dynamic/public';

// Firebase web config is public by design (it ships to every browser).
// Env vars override these defaults if set. Access is protected by firestore.rules.
const config = {
  apiKey: env.PUBLIC_FIREBASE_API_KEY || 'AIzaSyDRnUssa4Kzo6qZwCJYFw8V_UhmctHddBw',
  authDomain: env.PUBLIC_FIREBASE_AUTH_DOMAIN || 'yumora-fe947.firebaseapp.com',
  projectId: env.PUBLIC_FIREBASE_PROJECT_ID || 'yumora-fe947',
  storageBucket: env.PUBLIC_FIREBASE_STORAGE_BUCKET || 'yumora-fe947.firebasestorage.app',
  messagingSenderId: env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '125715553776',
  appId: env.PUBLIC_FIREBASE_APP_ID || '1:125715553776:web:0594b37f6edba61da71135',
  measurementId: env.PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-QTBPSYSHY5'
};

const app: FirebaseApp = getApps().length ? getApps()[0] : initializeApp(config);
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);

if (browser) {
  isSupported().then((ok) => ok && getAnalytics(app)).catch(() => {});
}

export { app, auth, db };
