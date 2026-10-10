import EditCoursePage from '@/components/dashboard/Teacher/EditCourse/EditCoursePage';
import React from 'react'

const page = async({params}:{params:{idCourse:string}}) => {
const {idCourse} =await params


    return (

<EditCoursePage idCourse={idCourse} />
  )
}

export default page