import { getTeacherDashboard } from '@/actions/admin/teacher/get-teacher-dashboard'
import Teacher from '@/components/dashboard/Admin/Teacher/Teacher'
import React from 'react'

const page = async({searchParams}:{searchParams:Record<string, string>}) => {

    const {status}= await searchParams || "all"
    const {page}= await searchParams 
  const data=await getTeacherDashboard(status,5,Number(page) ?? 1)

  return (
    <Teacher data={data}/>
  )
}

export default page