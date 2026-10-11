'use client'

import React from 'react'
import ReviewsSection from './ReviewsSection'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { useParams, useRouter } from 'next/navigation'
import { AddReview } from './AddReview'

interface CourseReviewsPropsType {
  reviews: {
    name: string
    rate: number
    comment: string
  }[]
  ratingStats: {
    averageRating: number
    totalReviews: number
    counts: number[]
  }
}

const CourseReviews = ({ reviews, ratingStats }: CourseReviewsPropsType) => {
  const { slug } = useParams()
  const router = useRouter()

  return (
    <div className="flex flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:gap-25 lg:px-10">

      {/* Rating summary */}
      <div className="flex w-full flex-col gap-4 lg:flex-1/3">
        <h2 className="text-2xl font-semibold text-foreground">
          Learner reviews
        </h2>

        <div className="flex flex-col">
          <span className="text-4xl text-foreground">
            {ratingStats?.averageRating}
          </span>

          <span className="text-muted-foreground">
            {ratingStats?.totalReviews} reviews
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {ratingStats?.counts.map((i, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <div className="w-14 shrink-0 sm:w-auto">
                {Math.abs(5 - index)} stars
              </div>

              <Progress
                value={+i}
                className="flex-1"
                id="progress-upload"
              />

              <span className="w-10 shrink-0 text-right">
                {i}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="min-w-0 w-full lg:flex-2/3">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-muted-foreground">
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
                variant="link"
                onClick={() => {
                  router.push(`${slug}/reviews`)
                }}
                className="text-muted-foreground"
              >
                View more reviews
              </Button>
            )}
          </>
        ) : (
          <div className="mt-4 flex min-h-40 items-center justify-center rounded-lg border border-dashed border-border">
            <div className="px-4 text-center">
              <p className="font-medium text-foreground">
                No reviews yet
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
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