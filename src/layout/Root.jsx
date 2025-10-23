import React from 'react';
import NavBar from '../components/Navbar/NavBar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer/Footer';

const Root = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <div className="sticky top-0 z-50">
        <NavBar></NavBar>
      </div>
      <div className="flex-1">
        <Outlet></Outlet>
      </div>
      <div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default Root;
