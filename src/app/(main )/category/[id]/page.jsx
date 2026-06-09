import LeftSide from '@/components/share/HOMEPAGE/news/LeftSide';
import NewsCard from '@/components/share/HOMEPAGE/news/NewsCard';
import RightSideBar from '@/components/share/HOMEPAGE/news/RightSideBar';
import { getCategories, getNewsByCategoryId } from '@/lib/data';
import React from 'react';





const NewsCategoryPage = async ({params}) => {
  const  {id}  = await params;
  console.log( id , "paramsRes");



 const categories = await getCategories();
 const news = await  getNewsByCategoryId(id)  ;

  

  return (
    

       <div className="container mx-auto  grid grid-cols-12 gap-4  my-[60px]">

    <div className="col-span-3">
      <LeftSide  categories={categories}  activedId={id}/>
    </div>

<div className=' col-span-6' >
  <h2 className="  text-lg">News By Category </h2>

<div  className="space-y-4  mt-6">
       {news.length > 0 ? (
        news.map((n) => {
return (
<NewsCard 
 key = {n._id}
 news={n} >
 
</NewsCard>
);
        })

     ): (
       <h2 className=' text-4xl text-center my-7'>
      No news found
      </h2>

       )}
   
      </div>
    </div> 

    <div className=" col-span-3">
    <RightSideBar/>

    </div>
  </div>
    
    
    
    
  );
};

export default NewsCategoryPage;