'use server'

import prisma from "@/lib/prisma"

export const hideLesson=async(idLesson:string)=>{

const hide =await prisma.lesson.update({
    where:{
        id:idLesson
    },
    data:{
        status:'ARCHIVED'   
    }
})

return hide


}