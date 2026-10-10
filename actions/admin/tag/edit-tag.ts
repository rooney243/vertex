'use server'

import prisma from "@/lib/prisma"

export const editTag=async (dataTag:{id:string,title:string})=>{

    const{
        id,
        title
    }=dataTag


    const editTag=await prisma.tag.update({
        where:{
            id
        },
        data:{
            title
        }
    })

return editTag


}