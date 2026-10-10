'use server'

import prisma from "@/lib/prisma"

interface dataToAddType{
    description:boolean
    image:boolean
    tag:boolean
    category:boolean
    lesson:boolean
    quiz:boolean
    project:boolean
    section:boolean
}
export const addCourseRequirement=async(dataToAdd:dataToAddType)=>{


    const addCourseReq=await prisma.courseContentRequirements.create({
        data:{
            ...dataToAdd
        }
    })

return addCourseReq

}