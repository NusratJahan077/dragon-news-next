import React from 'react';
import logo from '@/assets/logo.png'
import Image from 'next/image';
import { compareAsc, format } from "date-fns";


const Header = () => {
  return (
    <div className='text-center py-8 space-y-2'>
     
      <Image  src={logo} alt='logo' className='mx-auto' width={400} height={200} />
     <p>Journalism Without Fear or Favour</p>

     <p className='font-semibold'> {format(new Date(), "EEEE , MMMM dd , Y")}</p>
    </div>
  );
};

export default Header;