'use server'

import prisma from "@/lib/prisma"

export const getCourseRequireForTeacher=async()=>{

    const courseRequire=await prisma.courseContentRequirements.findFirst()

  if (!courseRequire) {
    throw new Error("Course Require setting is not configured")
  }

return {
    description:courseRequire?.description,
    category:courseRequire?.category,
    tag:courseRequire?.tag,
    section:courseRequire?.section,
    lesson:courseRequire?.lesson,
    image:courseRequire?.image,
    project:courseRequire?.project,
    quiz:courseRequire?.quiz,
}


}