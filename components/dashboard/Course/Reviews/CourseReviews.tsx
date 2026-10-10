'use client'

import React from 'react'
import ReviewsSection from './ReviewsSection'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { useParams, useRouter } from 'next/navigation'
import { AddReview } from './AddReview'


interface CourseReviewsPropsType{
  reviews:{
      name:string 
    , rate:number 
    ,comment:string
    }[],
  ratingStats:{
    averageRating:number
    totalReviews:number
    counts:number[]
  }
}
const CourseReviews = ({ reviews, ratingStats }:CourseReviewsPropsType) => {
  const { slug } = useParams()
  const router = useRouter()

  return (
    <div className='px-10 flex gap-25'>

      <div className='flex-1/3 flex flex-col gap-4'>
        {/* showing rating */}
        <h2 className="text-2xl font-semibold text-foreground">
          Learner reviews
        </h2>

        <div className='flex flex-col'>
          <span className='text-4xl text-foreground'>
            {ratingStats?.averageRating}
          </span>

          <span className='text-muted-foreground'>
            {ratingStats?.totalReviews} reviews
          </span>
        </div>

        <div className='flex flex-col gap-4'>
          {ratingStats?.counts.map((i, index) => {
            return (
              <div
                key={index}
                className='flex gap-2 items-center text-muted-foreground'
              >
                <div>{Math.abs(5 - index)} stars</div>

                <Progress
                  value={+i}
                  className='flex-1/2'
                  id="progress-upload"
                />

                <span className='text-center'>
                  {i}%
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* showing reviews */}
      <div className='flex-2/3'>

        <div className='flex justify-between items-center'>
          <div className='text-muted-foreground'>
            {ratingStats?.totalReviews > 0
              ? `Showing ${Math.min(3, ratingStats.totalReviews)} of ${ratingStats.totalReviews}`
              : 'No reviews yet'}
          </div>

          {true && <AddReview />}
        </div>

        {ratingStats?.totalReviews > 0 ? (
          <>
            <ReviewsSection reviews={reviews} />

            {ratingStats.totalReviews > 3 && (
              <Button
                variant={'link'}
                onClick={() => {
                  router.push(`${slug}/reviews`)
                }}
                className='text-muted-foreground'
              >
                View more reviews
              </Button>
            )}
          </>
        ) : (
          <div className='flex min-h-40 items-center justify-center rounded-lg border border-dashed border-border mt-4'>
            <div className='text-center'>
              <p className='font-medium text-foreground'>
                No reviews yet
              </p>

              <p className='mt-1 text-sm text-muted-foreground'>
                Be the first to review this course.
              </p>
            </div>
          </div>
        )}

      </div>

    </div>
  )
}

export default CourseReviews