import React from 'react'
interface ReviewCardPropsType
  {
    review:{
      name:string 
    , rate:number 
    ,comment:string
    }
    
  }

const ReviewCard = ({ review }:ReviewCardPropsType) => {
  return (
    <div className="flex gap-6 border-2 border-border bg-card p-5 rounded-xl">

      <div className="min-w-30 font-semibold text-sm sm:text-base text-card-foreground">
        {review.name}
      </div>

      <div className="flex flex-col gap-3">

        <div className="text-sm text-muted-foreground">
          ⭐ {review.rate} · Reviewed on Nov 30, 2025
        </div>

        {/* نص الريفيو */}
        <p className="text-card-foreground leading-relaxed">
          {review.comment}
        </p>

      </div>
    </div>
  )
}

export default ReviewCard