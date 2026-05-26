'use client';

import React from 'react';

import { useScrollToTop } from '@/hooks/use-scroll-to-top';

import { cn } from '@/lib/utils';

import { ScrollToTopButton } from '../scroll-to-top';
import Footer from './footer';
import Navbar from './navbar';
import TopNavbar from './top-nav-bar';

interface ILayoutProps {
  children: React.ReactNode;
  navbarClassName?: string;
}

const Layout: React.FC<ILayoutProps> = ({ children, navbarClassName }) => {
  const { isVisible, scrollToTop } = useScrollToTop({ threshold: 300 });
  return (
    <div className='relative'>
      <div
        className={cn(
          '  border-gray-500',
          // isHome ? 'fixed' : 'sticky',
          navbarClassName
        )}
      >
        <TopNavbar />
        <Navbar />
      </div>
      <div className='lg:min-h-screen'>{children}</div>
      <Footer />
      {isVisible && <ScrollToTopButton onClick={scrollToTop} />}
    </div>
  );
};

export default Layout;
