import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, facebookProvider, db } from '../utils/firebase';

const AuthContext = createContext(null);

export const ADMIN_EMAILS = ['admin@budmat.mn']; // Админы имэйл жагсаалт

export function AuthProvider({ children }) {
  const [user, setUser]     = useState(null);
  const [isAdmin, setAdmin] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Firestore-д хэрэглэгчийн мэдээлэл хадгалах
        const userRef = doc(db, 'users', firebaseUser.uid);
        const userSnap = await getDoc(userRef);

        const userData = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName,
          photo: firebaseUser.photoURL,
          provider: 'facebook',
        };

        if (!userSnap.exists()) {
          await setDoc(userRef, { ...userData, createdAt: serverTimestamp(), role: 'customer' });
        }

        const role = userSnap.exists() ? userSnap.data().role : 'customer';
        setAdmin(role === 'admin' || ADMIN_EMAILS.includes(firebaseUser.email));
        setUser({ ...userData, role });
      } else {
        setUser(null);
        setAdmin(true);
      }
      setLoading(false);
    });
  }, []);

  const loginWithFacebook = async () => {
    try {
      await signInWithPopup(auth, facebookProvider);
    } catch (err) {
      console.error('Facebook login error:', err);
      throw err;
    }
  };

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, loginWithFacebook, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
