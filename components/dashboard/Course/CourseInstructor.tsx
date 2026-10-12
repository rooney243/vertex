'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

interface CourseInstructorProps {
  instructor: {
    image?: string
    name: string
    specialization: string
    id: string
  }
}

const CourseInstructor = ({ instructor }: CourseInstructorProps) => {
  const router = useRouter()

  return (
    <div className="h-fit w-full rounded-xl border p-4 shadow-md sm:p-5 ">
      <div className="flex flex-col gap-4">
        <h2 className="border-b pb-2 text-lg font-semibold">
          Instructor
        </h2>

        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          {instructor?.image ? (
            <Image
              src={instructor.image}
              width={80}
              height={80}
              alt="Instructor avatar"
              className="size-12 shrink-0 rounded-full border object-cover sm:size-20"
            />
          ) : (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border sm:size-20">
              {instructor?.name?.[0]}
            </span>
          )}

          <div className="flex min-w-0 flex-col gap-1">
            <span
              className="cursor-pointer wrap-break-word text-base font-semibold"
              onClick={() => router.push(`/profile/${instructor?.id}`)}
            >
              {instructor?.name}
            </span>

            <span className="wrap-break-word text-sm text-muted-foreground">
              {instructor?.specialization}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseInstructor