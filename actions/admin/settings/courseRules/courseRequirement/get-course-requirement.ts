'use server'

import prisma from "@/lib/prisma"

export const getCourseRequirement=async()=>{

const getCourseRequirement=await prisma.courseContentRequirements.findFirst()

return {
    id:getCourseRequirement?.id ?? '',
    tag:getCourseRequirement?.tag ?? false,
    category :getCourseRequirement?.category ?? false,
    section:getCourseRequirement?.section ?? false,
    lesson:getCourseRequirement?.lesson ?? false,
    quiz:getCourseRequirement?.quiz ?? false,
    description:getCourseRequirement?.description ?? false,
    image:getCourseRequirement?.image ?? false,
    project:getCourseRequirement?.project ?? false
}

}