import {
  onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  updateProfile, sendPasswordResetEmail, signOut as fbSignOut, GoogleAuthProvider, signInWithPopup, type User
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '$lib/firebase/client';

export type Role = 'customer' | 'vendor' | 'rider' | 'admin';

class AuthStore {
  user = $state<User | null>(null);
  role = $state<Role>('customer');
  ready = $state(false);
  private started = false;

  init() {
    if (this.started) return;
    this.started = true;
    onAuthStateChanged(auth, async (u) => {
      this.user = u;
      this.role = 'customer';
      if (u) {
        try {
          const token = await u.getIdTokenResult();
          if (token.claims.admin === true) this.role = 'admin';
          else {
            const snap = await getDoc(doc(db, 'users', u.uid));
            const r = snap.exists() ? snap.data().role : null;
            if (r === 'vendor' || r === 'rider' || r === 'admin') this.role = r;
          }
        } catch { /* keep customer */ }
      }
      this.ready = true;
    });
  }

  get initial() {
    const n = this.user?.displayName || this.user?.email || '';
    return n ? n[0].toUpperCase() : '·';
  }

  private async ensureProfile(u: User, name?: string, phone?: string) {
    const ref = doc(db, 'users', u.uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        name: name || u.displayName || '',
        email: u.email || '',
        phone: phone || '',
        role: 'customer',
        createdAt: serverTimestamp()
      });
    }
  }

  async signIn(email: string, password: string) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    await this.ensureProfile(cred.user).catch(() => {});
  }

  async signUp(email: string, password: string, name: string, phone = '') {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (name) await updateProfile(cred.user, { displayName: name });
    await this.ensureProfile(cred.user, name, phone).catch(() => {});
  }

  async google() {
    const cred = await signInWithPopup(auth, new GoogleAuthProvider());
    await this.ensureProfile(cred.user).catch(() => {});
  }

  async resetPassword(email: string) { await sendPasswordResetEmail(auth, email); }

  async signOut() { await fbSignOut(auth); }
}

export const authStore = new AuthStore();

export function authMessage(e: unknown): string {
  const code = (e as { code?: string })?.code || '';
  const map: Record<string, string> = {
    'auth/invalid-email': 'That email address looks invalid.',
    'auth/missing-password': 'Enter your password.',
    'auth/weak-password': 'Use a password of at least 6 characters.',
    'auth/email-already-in-use': 'An account with this email already exists. Try signing in.',
    'auth/invalid-credential': 'Wrong email or password.',
    'auth/user-not-found': 'Wrong email or password.',
    'auth/wrong-password': 'Wrong email or password.',
    'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
    'auth/network-request-failed': 'Network problem. Check your connection.',
    'auth/missing-email': 'Enter your email address first.',
    'auth/popup-closed-by-user': 'Sign-in was cancelled.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled yet in Firebase.',
    'auth/unauthorized-domain': 'This domain is not authorised in Firebase Auth settings.'
  };
  return map[code] || 'Something went wrong. Please try again.';
}
