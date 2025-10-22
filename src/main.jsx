import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { RouterProvider } from 'react-router';
import { Router } from './Router/Router.jsx';
import FirebaseContext from './FirebaseContext/FirebaseContext.jsx';
import { ToastContainer } from 'react-toastify';
import CardContext from './CardContext/CardContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FirebaseContext>
      <CardContext>
        <RouterProvider router={Router}></RouterProvider>
        <ToastContainer />
      </CardContext>
    </FirebaseContext>
  </StrictMode>
);
