import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Web app Firebase configuration (public client config, safe to ship).
const firebaseConfig = {
  apiKey: 'AIzaSyCPMurUPbIFvLlAzXyUHRzDFXbct4NKLtk',
  authDomain: 'lights-out-6dc51.firebaseapp.com',
  databaseURL: 'https://lights-out-6dc51-default-rtdb.firebaseio.com',
  projectId: 'lights-out-6dc51',
  storageBucket: 'lights-out-6dc51.firebasestorage.app',
  messagingSenderId: '975171091190',
  appId: '1:975171091190:web:5834973c59e2549edf4ad7',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export function signOutUser() {
  return signOut(auth);
}

// Popup closed/replaced by the user: not an error worth showing.
export function isPopupDismissed(error) {
  return (
    error?.code === 'auth/popup-closed-by-user' || error?.code === 'auth/cancelled-popup-request'
  );
}
