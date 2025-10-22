import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import React, { createContext, use, useEffect, useRef, useState } from 'react';
import { auth } from '../firebase/Firebase.init';

export const AuthContext = createContext();

const googleProvider = new GoogleAuthProvider();

const FirebaseContext = ({ children }) => {
  const [loginUser, setLoginUser] = useState(null);
  const [authLoader, setAuthLoader] = useState(true);
  const [passwordREmail, setPasswordREmail] = useState('');

  const registrationWithEmail = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const profileUpdate = (info) => {
    return updateProfile(auth.currentUser, info);
  };
  const googleLogin = () => {
    return signInWithPopup(auth, googleProvider);
  };

  const loginEmail = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    return signOut(auth);
  };
  const forgetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setLoginUser(user);
      } else {
        setLoginUser(null);
      }
      setAuthLoader(false);
    });
    return () => unsubscribe();
  }, []);

  const authValue = {
    setLoginUser,
    loginUser,
    authLoader,
    registrationWithEmail,
    profileUpdate,
    logout,
    googleLogin,
    loginEmail,
    passwordREmail,
    setPasswordREmail,
    forgetPassword,
  };
  return <AuthContext value={authValue}>{children}</AuthContext>;
};

export default FirebaseContext;
