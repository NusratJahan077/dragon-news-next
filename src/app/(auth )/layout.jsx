import Navbar from '@/components/share/Navbar';
import React, { Children } from 'react';

const AuthLayout = ({children}) => {
  return (
    <div>
      <Navbar/>
      {children}
    </div>
  );
};

export default AuthLayout;