import React from 'react';
import { FaFacebook, FaGithub, FaGoogle, FaTwitter } from 'react-icons/fa';
import { FaSquareInstagram } from 'react-icons/fa6';
import classroom from '@/assets/class.png'
import swimming from '@/assets/swimming.png'
import playground from '@/assets/playground.png'
import Image from 'next/image';

const RightSideBar = () => {
  return (
    <div>
      <h2 className='font-bold text-l mb-3' >Login With</h2>
      
    <div className='flex flex-col gap-2'>
        <button className='btn border-blue-500 text-blue-500'>
      <FaGoogle />
      Login with Google
      </button>

      <button className='btn border-blue-500 text-blue-500'>
        <FaGithub />
        Login with Github
        </button>
       <div>


  <div className='  w-[267px] ml-6 '>
    <h2 className='font-lg  font-semibold mb-7  '>Find Us On</h2>
  
  <div className="flex items-center gap-2 p-4 border border-gray-100">
    <FaFacebook className='text-blue-500' />
    Facebook
  </div>

  {/* Twitter */}
  <div className="flex items-center gap-2 p-4 border border-gray-100">
    <FaTwitter className='text-blue-500' />
    Twitter
  </div>

<div className="flex items-center gap-2 p-4  border border-gray-100">
  {/* Instagram */}
    <FaSquareInstagram className='text-[#D82D7E]'/>
    Instagram
  </div>


</div>

<div className='bg-[#F3F3F3]  ml-6 '>
  
  <h2 className='font-lg  font-semibold mt-7 text-xl  pt-4 pl-2.5'>Q-Zone</h2>

    <Image src ={classroom} alt= "classroom"  className='mx-auto' width={259} height={200}></Image>
    <Image src ={swimming}  alt= "swimming"  className='mx-auto' width={259} height={200}></Image>
    <Image src ={playground} alt= "playground"  className='mx-auto' width={259} height={200}></Image>
  
  
</div>

        </div>
    </div>

    </div>
  );
};

export default RightSideBar;