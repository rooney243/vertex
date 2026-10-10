import React from 'react'
import { DataTable } from '@/components/dashboard/DataTable/data-table'
import {columns} from './Columns'


interface instructorCoursesType{
    data:{
      courses:{
          id: string
    title: string
    image: string | null
    description: string | null
    price: number | null
    status: string
  publishedAt: Date | null; // <-- مطلوب
    _count: {
      enrollments: number
    }
      }[]
      page:number
      totalPages:number
    }
  
  platform:{
timezone:string | null
}|null 
};

const InstructorCourses = ({data,platform}:instructorCoursesType) => {
 
  return (
    <DataTable data={data?.courses}  totalPages={data?.totalPages} columns={columns(platform?.timezone ?? '')}/>

)
}

export default InstructorCourses