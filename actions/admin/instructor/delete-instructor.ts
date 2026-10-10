'use server'

import prisma from "@/lib/prisma";

export const deleteInstructor=async(id:string)=>{


const deleted=await prisma.instructor.delete({
    where:{
        id
    }
})


return deleted

}