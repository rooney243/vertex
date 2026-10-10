import { getMyCourses } from '@/actions/student/myCourses/get-my-courses';
import MyCourses from '@/components/dashboard/Student/MyCourses/MyCourses'
import React from 'react'

const page = async({searchParams}:{searchParams:Record<string, "all" | "progress" | "completed">}) => {

const searchParam=await searchParams;
const type=searchParam?.type

        const myCourses=await getMyCourses(type)


  return (
    <MyCourses myCourses={myCourses} />
)
}

export default page