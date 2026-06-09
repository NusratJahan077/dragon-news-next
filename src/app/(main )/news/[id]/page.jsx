import { getNewsDetailsById } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark, CiShare2 } from 'react-icons/ci';
import { FaEye, FaStar } from 'react-icons/fa';
import { FaArrowLeftLong } from 'react-icons/fa6';



export const generateMetadata = async({params}) => {
  const {id} = await params;
  console.log(id ,"params");

const news =await getNewsDetailsById(id);
console.log(news  ,"news");

  return {
   title:news.title,
    description:news.details,
  };

};



const NewsDetailPage =async ({params}) => {

const {id} = await params;
// console.log(id , "paramsRes");
  
const news =await getNewsDetailsById(id);
console.log(news  ,"news");



return <div className='max-w-5xl  mx-auto my-8 \d'>

<div className="card bg-base-100 shadow-sm">

<div className="card-body">
      {/* Authoer info */}

    <div className='flex justify-between items-center bg-slate-200 p-4'>

    <div className='flex gap-1 items-center'>
    <Image  
    src={news.author?.img}
    alt={news.author?.name}
    height={40}
    width={40}
    className='rounded-full'
    />
    <h2 className='font-semibold'>{news.author?.name }</h2>
    <p className='text-xs'>{news.author?.published_data}</p>
      </div>

<div className='flex justify-between items-center'>
<CiBookmark />
<CiShare2 />
</div>

</div>
  

 <h2 className="card-title">{news.title}</h2>
    
<figure>
<Image
      src={news.image_url}
      alt={news.title}
      width={500}
      height={300}
      className='w-full'/>
      
  </figure>
  <p className='line-clamp-3'>{news.details}</p>

</div>


 <div className='flex items-center justify-between gap-2 m-7'>

  <div className='flex items-center gap-7'>

    <h2 className='flex items-center gap-3'>
      <FaStar className='text-lg text-yellow-500' />
      {news.rating.number}</h2>

    <h2 className='flex items-center gap-3'>
      <FaEye className='text-lg'/>
      {news.total_view}</h2>
    
    </div>
    <Link href={`/category/${news.category_id}`}>

  <button className=' btn bg-pink-600 text-white'>
    <FaArrowLeftLong />
    All news in this category
    </button>

  </Link>

</div>


</div>
    </div>
  
};

export default NewsDetailPage;