import { getPlatform } from '@/actions/admin/settings/platform/get-platform'
import { getTeacherById } from '@/actions/admin/teacher/get-teacher-by-id'
import TeacherById from '@/components/dashboard/Admin/Teacher/TeacherById/TeacherById'
import React from 'react'

const page = async({params,searchParams}:{params: Promise<{ id: string }>, 
  searchParams: Promise<{
    [key: string]: string 
  }>
}) => {



    const {id}=await params
    const {page}=await searchParams 
    const teacher=await getTeacherById(id,Number(page ?? 1 ) ,5)
    const platform=await getPlatform()

  return (
    <TeacherById instructor={teacher} platform={platform} />
)
}

export default page