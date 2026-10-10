import { getMyCourseById } from '@/actions/student/myCourses/get-my-course-by-id';
import CourseIDEnrolled from '@/components/dashboard/CourseEnrolled/CourseIDEnrolled';
import React from 'react'

const page =async ({params}:{params:{courseId:string}}) => {

    const {courseId} = await params
        const myCourse=await getMyCourseById(courseId)
        
    return (
    <div>
        
<CourseIDEnrolled course={myCourse} />
    </div>
  )
}

export default page