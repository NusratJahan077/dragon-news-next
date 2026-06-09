import React from 'react';
import Marquee from 'react-fast-marquee';

const news =[
  {
    _id:'1',
    title: "Breaking News :  Major Event Unfolds in the City",
  }
  ,
  {
    _id:'2',
    title: "Breaking News :  New Polocy Announced by the Goverment",
  },

  {
    _id:'3',
    title: "Breaking News :  Sports Team Wins Championship",
  },
];


const BreakingNews = () => {
  return (
    <div className='flex justify-center gap-4 items-center bg-gray-200 py-2 px-2 container mx-auto'>
        <button className='btn bg-emerald-700 text-white'>
          Latest News
        </button>
      <Marquee  pauseOnHover ={true}  speed={100}>
      {news.map((n) => (
       <span key= {n._id} className="mx-6"> {n.title}</span>
))}
      </Marquee>
    </div>
  );
};

export default BreakingNews;