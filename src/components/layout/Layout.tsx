import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  
  // Pages that should have full-width layout (no container padding)
  const fullWidthPages = ['/', '/analyze', '/dashboard'];
  const isFullWidth = fullWidthPages.includes(location.pathname);
  
  // Hide navbar/footer on auth pages
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="min-h-screen flex flex-col">
      {!isAuthPage && <Navbar />}
      
      <main className={`flex-1 ${!isAuthPage && !isFullWidth ? 'container mx-auto px-4 sm:px-6 lg:px-8 py-8' : ''}`}>
        {children}
      </main>
      
      {!isAuthPage && <Footer />}
    </div>
  );
};

export default Layout;