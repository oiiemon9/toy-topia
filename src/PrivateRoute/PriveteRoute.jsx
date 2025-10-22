import React, { use } from 'react';
import { AuthContext } from '../FirebaseContext/FirebaseContext';
import { Navigate, useLocation } from 'react-router';
import Loading from '../components/Loading/Loading';

const PriveteRoute = ({ children }) => {
  const { loginUser, authLoader } = use(AuthContext);
  const location = useLocation();

  if (authLoader) {
    return <Loading></Loading>;
  }
  if (loginUser) {
    return children;
  }

  return <Navigate to="/login" state={location.pathname}></Navigate>;
};

export default PriveteRoute;
