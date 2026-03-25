// ⚠️ FIREBASE ТОХИРУУЛГА - ЭНД ӨӨРИЙН CONFIG ОРУУЛНА УУ
// Firebase Console → Project Settings → Your apps → Web app

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, FacebookAuthProvider } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
apiKey: "AIzaSyAcqj0FH8Y8tg8hy4Vsv70knTHoK6Awc-4",
  authDomain: "web1-f6df0.firebaseapp.com",
  projectId: "web1-f6df0",
  storageBucket: "web1-f6df0.firebasestorage.app",
  messagingSenderId: "374319756400",
  appId: "1:374319756400:web:a15c9ac654b00a8463f0b5",
  measurementId: "G-H1XV8V9127"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const facebookProvider = new FacebookAuthProvider();
facebookProvider.addScope('email');
facebookProvider.addScope('public_profile');

export default app;
