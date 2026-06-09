"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const Navlink = ({href , className ,children}) => {
const pathname =usePathname()
  console.log(pathname  ,"pathname");

  const isActive =href === pathname;




  return (
    <div>
      <Link 
      href={href}
      className= { `${isActive ? "border-b-2  border-b-red-600" : "" } ${className}` }
      >
         {children}</Link>
    </div>
  );
};

export default Navlink;