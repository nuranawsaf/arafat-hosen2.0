import React from 'react';

import BrandLogo from '@/components/brand-logo';

import { NavMenu } from '../nav-menu';

const DesktopNavbar = () => {
  return (
    <nav className='hidden bg-background/90 py-6 backdrop-blur-lg lg:block font-outfit tracking-wider'>
      <div className='container flex items-center justify-between border-b border-t border-gray-500 py-6'>
        <NavMenu />
        <div className='flex items-center gap-4 '>
          <div className='border-2 border-primary rounded-full p-4 object-cover'>
            <img src='/icon/email.svg' alt='' />
          </div>
          <div>
            <p className='text-primary'>Email us:</p>
            <p className='text-base font-light'>artistarafat@gmail.com</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DesktopNavbar;
