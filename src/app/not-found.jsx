import Link from 'next/link';
import React from 'react';

const NotFound  = () => {
  return (
    <div className='flex  justify-center items-center flex-col h-[80vh]'>
      <h1 className='font-bold text-7xl text-blue-600'>This Page is not found</h1>

<Link href={"/"} className=' pt-7'>
      <button className='btn bg-blue-400 '>Go Home</button>
</Link>
    </div>
  );
};

export default NotFound ;