import Link from "next/link";
import React from "react";
import { FaUserCircle } from "react-icons/fa";
import Navlink from "./Navlink";

const Navbar = ({}) => {
  return (
    <div className="container mx-auto flex justify-between
    ">
     
     <div></div>
        <ul className="absolute  left-1/2 -translate-x-1/2  flex items-cente gap-7  opacity-60  pt-9">
          
          <li>< Navlink href={"/"}>Home  </Navlink></li>
  <li>< Navlink href={"/about-us"}>About </Navlink></li>
    <li>< Navlink href={"/career"} className={"text-blue-600"}>Career</Navlink></li>
        </ul>


      {/* Right Side */}
      <div className="navbar-end flex items-center gap-4  pt-7">
        <FaUserCircle className="text-3xl" />

        <button className="btn w-[140px] bg-gray-800   text-white">
       
         <Link href= {"/login"}> Login </Link>
        </button>
      </div>
    </div>
  );
};

export default Navbar;