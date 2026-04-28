import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db, IS_DEMO_MODE } from '../firebase/config';

// Real Firebase imports (only used when not in demo mode)
let signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged;
let docFn, setDocFn, getDocFn;

if (!IS_DEMO_MODE) {
  const authModule = await import('firebase/auth');
  signInWithEmailAndPassword = authModule.signInWithEmailAndPassword;
  createUserWithEmailAndPassword = authModule.createUserWithEmailAndPassword;
  signOut = authModule.signOut;
  onAuthStateChanged = authModule.onAuthStateChanged;

  const firestoreModule = await import('firebase/firestore');
  docFn = firestoreModule.doc;
  setDocFn = firestoreModule.setDoc;
  getDocFn = firestoreModule.getDoc;
}

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

// Determine role from email (for demo/signup purposes)
const getRoleFromEmail = (email) => {
  if (email.includes('admin')) return 'ngo';
  if (email.includes('coordinator')) return 'nss_coordinator';
  if (email.includes('student')) return 'nss_student';
  return 'volunteer';
};

// ============================================================
// MOCK AUTH (Demo Mode — used when Firebase is not configured)
// ============================================================
const mockAuth = {
  currentUser: null,
  callbacks: [],

  onAuthStateChanged: (callback) => {
    mockAuth.callbacks.push(callback);
    const user = JSON.parse(localStorage.getItem('mockUser')) || null;
    mockAuth.currentUser = user;
    callback(user);
    return () => {
      mockAuth.callbacks = mockAuth.callbacks.filter(cb => cb !== callback);
    };
  },

  _triggerAuthChange: (user) => {
    mockAuth.callbacks.forEach(cb => cb(user));
  },

  signInWithEmailAndPassword: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (password === 'password') {
          const role = getRoleFromEmail(email);
          const user = { uid: Math.random().toString(), email, role };
          localStorage.setItem('mockUser', JSON.stringify(user));
          mockAuth.currentUser = user;
          mockAuth._triggerAuthChange(user);
          resolve({ user });
        } else {
          reject(new Error('Invalid password. Use "password" for testing.'));
        }
      }, 500);
    });
  },

  createUserWithEmailAndPassword: async (email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const role = getRoleFromEmail(email);
        const user = { uid: Math.random().toString(), email, role };
        localStorage.setItem('mockUser', JSON.stringify(user));
        mockAuth.currentUser = user;
        mockAuth._triggerAuthChange(user);
        resolve({ user });
      }, 500);
    });
  },

  signOut: async () => {
    localStorage.removeItem('mockUser');
    mockAuth.currentUser = null;
    mockAuth._triggerAuthChange(null);
  }
};

// ============================================================
// AUTH PROVIDER
// ============================================================
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (IS_DEMO_MODE) {
      // Demo mode: use mock auth
      const unsubscribe = mockAuth.onAuthStateChanged(user => {
        setCurrentUser(user);
        setLoading(false);
      });
      return unsubscribe;
    } else {
      // Real Firebase mode
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          try {
            const userDocRef = docFn(db, 'users', firebaseUser.uid);
            const userDoc = await getDocFn(userDocRef);

            if (userDoc.exists()) {
              setCurrentUser({
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                role: userDoc.data().role,
                ...userDoc.data()
              });
            } else {
              const role = getRoleFromEmail(firebaseUser.email);
              await setDocFn(userDocRef, {
                email: firebaseUser.email,
                role: role,
                createdAt: new Date().toISOString()
              });
              setCurrentUser({
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                role: role
              });
            }
          } catch (error) {
            console.error('Error fetching user profile:', error);
            setCurrentUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              role: getRoleFromEmail(firebaseUser.email)
            });
          }
        } else {
          setCurrentUser(null);
        }
        setLoading(false);
      });
      return unsubscribe;
    }
  }, []);

  const login = async (email, password) => {
    if (IS_DEMO_MODE) {
      const result = await mockAuth.signInWithEmailAndPassword(email, password);
      return { user: result.user, role: result.user.role };
    }
    const result = await signInWithEmailAndPassword(auth, email, password);
    try {
      const userDoc = await getDocFn(docFn(db, 'users', result.user.uid));
      if (userDoc.exists()) {
        return { user: result.user, role: userDoc.data().role };
      }
    } catch (e) {
      console.error(e);
    }
    return { user: result.user, role: getRoleFromEmail(email) };
  };

  const signup = async (email, password) => {
    if (IS_DEMO_MODE) {
      const result = await mockAuth.createUserWithEmailAndPassword(email, password);
      return { user: result.user, role: result.user.role };
    }
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const role = getRoleFromEmail(email);
    await setDocFn(docFn(db, 'users', result.user.uid), {
      email: email,
      role: role,
      createdAt: new Date().toISOString()
    });
    return { user: result.user, role: role };
  };

  const logout = async () => {
    if (IS_DEMO_MODE) {
      return mockAuth.signOut();
    }
    return signOut(auth);
  };

  const value = {
    currentUser,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
