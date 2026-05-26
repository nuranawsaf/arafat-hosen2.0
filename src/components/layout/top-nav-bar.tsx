import React from 'react';

import Link from 'next/link';

import { topNavLinks } from '@/config/nav-links';

import BrandLogo from '../brand-logo';

const TopNavbar = () => {
  return (
    <div className='hidden w-full py-2 lg:block'>
      <div className='container flex items-center justify-between gap-4 '>
        <BrandLogo />
        <div className='flex items-center justify-center gap-3 '>
          <img src='/icon/cart.svg' alt='' />
          <span className='text-xl font-light'>Cart (0)</span>
        </div>
      </div>
    </div>
  );
};

export default TopNavbar;
