'use server'

import prisma from "@/lib/prisma"

export const deleteTag=async(id:string)=>{

    const deleteTag=await prisma.tag.delete({
        where:{
            id
        }
    })


return deleteTag

}