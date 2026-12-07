import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { browser } from '$app/environment';
import { env } from '$env/dynamic/public';

// Firebase config comes only from environment variables (set them in Vercel).
// Placeholder keeps build/SSR from crashing if they are missing; Firebase calls then fail.
const missing = !env.PUBLIC_FIREBASE_API_KEY || !env.PUBLIC_FIREBASE_PROJECT_ID;
if (missing && browser) console.error('Yumora: PUBLIC_FIREBASE_* environment variables are not set.');
const config = {
  apiKey: env.PUBLIC_FIREBASE_API_KEY || 'missing-env',
  authDomain: env.PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.PUBLIC_FIREBASE_PROJECT_ID || 'missing-env',
  storageBucket: env.PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.PUBLIC_FIREBASE_APP_ID,
  measurementId: env.PUBLIC_FIREBASE_MEASUREMENT_ID
};

const app: FirebaseApp = getApps().length ? getApps()[0] : initializeApp(config);
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);

if (browser && !missing) {
  isSupported().then((ok) => ok && getAnalytics(app)).catch(() => {});
}

export { app, auth, db };
