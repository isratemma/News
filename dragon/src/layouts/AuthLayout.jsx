import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const AuthLayout = () => {
  return (
    <div className='bg-base-200' >
      <header className="w-11/12 mx-auto py-4">
        <Navbar></Navbar>
      </header>
      <main className="w-11/12 mx-auto py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;
