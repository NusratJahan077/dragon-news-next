import Link from 'next/link';
import React from 'react';

const LeftSide = ({categories ,activedId}) => {
  return (
    <div>
      <h2 className="font-bold  text-lg  ">All Caterogy </h2>

<ul className=" flex flex-col gap-3 mt-6">
  
  { categories.news_category.map(categories =>{
      return (
      <li 
      key={categories.category_id}
      className= {`${activedId === categories.category_id && "bg-blue-500 text-white" }  rounded-md font-bold  text-center text-mnd`}>


       <Link 
    href={`/category/${categories.category_id}`}
    className='block p-2'
    
    >
      {" "}
      {categories.category_name}
    
    </Link>
 </li>

         );
        }) }

      </ul>

    </div>
  );
};

export default LeftSide;