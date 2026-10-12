import CourseContent from '@/components/dashboard/Course/CourseContent'
import CourseInstructor from '@/components/dashboard/Course/CourseInstructor'
import React from 'react'

interface courseContentEnrolledType {
  sections: {
    id: string
    title: string,
    lessons: {
      title: string
      id: string
      type: 'project' | 'lesson'
      accessAble: boolean
      duration: string
    }[]
  }[],
  contentStats: {
    sectionsCount: number
    lessonsCount: number
    totalDuration: number
  },

  instructor: {
    image?: string
    name: string
    specialization: string
    id: string
  }
}

const CourseContentEnrolled = ({
  instructor,
  sections,
  contentStats
}: courseContentEnrolledType) => {
  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-5 min-w-0">

      <div className="w-full min-w-0 md:w-2/3">
        <h2 className="text-xl sm:text-2xl font-semibold">
          Course Content
        </h2>

        <CourseContent
          contentStats={contentStats}
          sections={sections}
        />
      </div>

      <div className="w-full min-w-0 md:w-1/3">
        <CourseInstructor instructor={instructor} />
      </div>

    </div>
  )
}

export default CourseContentEnrolled