import React from 'react'

interface ReviewCardPropsType {
  review: {
    name: string
    rate: number
    comment: string
  }
}

const ReviewCard = ({ review }: ReviewCardPropsType) => {
  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-xl border-2 border-border bg-card p-4 sm:p-5 lg:flex-row lg:gap-6">

      <div className="min-w-0 font-semibold text-sm text-card-foreground lg:min-w-30 lg:text-base">
        <span className="wrap-break-word">{review.name}</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="text-sm text-muted-foreground">
          ⭐ {review.rate} · Reviewed on Nov 30, 2025
        </div>

        <p className="wrap-break-word leading-relaxed text-card-foreground">
          {review.comment}
        </p>
      </div>

    </div>
  )
}

export default ReviewCard