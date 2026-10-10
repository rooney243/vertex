import { getCourseDashboard } from '@/actions/teacher/course/get-course-dashboard';
import CourseDashboard from '@/components/dashboard/Teacher/courseDashboard/CourseDashboard';
import React from 'react'

const page = async({params,searchParams}:{params:{idCourse:string},searchParams:Record<string, string>}) => {

    const{idCourse}=await params;

    const searchParam=await searchParams
    const page=searchParam.page ?? 1
    const assignmentId=searchParam.assignmentId ?? null

    const course=await getCourseDashboard(idCourse,page,assignmentId)
    

    if (!course) {
  return <div>Data not found</div>;
}
  return (
    <>

<CourseDashboard course={course} />

    </>

)
}

export default page