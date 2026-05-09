import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const Layout = () => {
  const location = useLocation();
  const hideNavbarOn = ['/signin', '/signup'];
  const shouldHideNavbar = hideNavbarOn.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {!shouldHideNavbar && <Navbar />}
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
