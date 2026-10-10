import { getMyProjects } from '@/actions/student/projects/get-my-projects'
import Projects from '@/components/dashboard/Student/Projects/Projects'
import React from 'react'

const page = async({searchParams}:{searchParams:Record<string, "all" | "completed" | "pending">}) => {

  const searchParam=await searchParams

  const {type}=searchParam
const projects=await getMyProjects(type)

  return (
    <Projects projects={projects} />
  )
}

export default page