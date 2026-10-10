'use server'

import prisma from "@/lib/prisma"

export const hideCourse=async(courseId:string)=>{

const archive=await prisma.course.update({
    data:{
        status:'ARCHIVED'
    },
    where:{
        id:courseId
    }
})

return archive
}