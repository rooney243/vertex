import React from 'react'
import ReviewCard from './ReviewCard'

interface ReviewsSectionPropstype{
 reviews: {
      name:string 
    , rate:number 
    ,comment:string
    }[]
}
const ReviewsSection = ({reviews}:ReviewsSectionPropstype) => {
  
  return (
    <div className='flex flex-col gap-5 my-5'>
       
       {reviews?.map((i,index)=>{return(
        <ReviewCard key={index} review={i} />
       )}

       )}
        


    </div>
  )
}

export default ReviewsSection