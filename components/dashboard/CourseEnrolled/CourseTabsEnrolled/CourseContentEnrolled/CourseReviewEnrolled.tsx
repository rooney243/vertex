import CourseReviews from '@/components/dashboard/Course/Reviews/CourseReviews'
import React from 'react'

interface CourseReviewEnrolledPropsType{
        ratingStats:{
        averageRating:number
        totalReviews:number
        counts:number[]
      }
      reviews:{
      name:string 
    , rate:number 
    ,comment:string
    }[]

}
const CourseReviewEnrolled = ({ratingStats,reviews}:CourseReviewEnrolledPropsType) => {
  return (
<CourseReviews ratingStats={ratingStats} reviews={reviews} />

  )
}

export default CourseReviewEnrolled