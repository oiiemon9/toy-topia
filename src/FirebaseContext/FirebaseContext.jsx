import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  updateProfile,
} from 'firebase/auth';
import React, { createContext, use, useEffect, useState } from 'react';
import { auth } from '../firebase/Firebase.init';

export const AuthContext = createContext();

const FirebaseContext = ({ children }) => {
  const [loginUser, setLoginUser] = useState(null);
  const [authLoader, setAuthLoader] = useState(true);

  const registrationWithEmail = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const profileUpdate = (user, info) => {
    return updateProfile(user, info);
  };
  const logout = () => {
    return signOut(auth);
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
  };
  return <AuthContext value={authValue}>{children}</AuthContext>;
};

export default FirebaseContext;
