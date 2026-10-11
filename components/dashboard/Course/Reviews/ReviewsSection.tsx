import React from 'react'
import ReviewCard from './ReviewCard'

interface ReviewsSectionPropstype {
  reviews: {
    name: string
    rate: number
    comment: string
  }[]
}

const ReviewsSection = ({ reviews }: ReviewsSectionPropstype) => {
  return (
    <div className="my-5 flex min-w-0 flex-col gap-5">
      {reviews?.map((i, index) => (
        <ReviewCard key={index} review={i} />
      ))}
    </div>
  )
}

export default ReviewsSection