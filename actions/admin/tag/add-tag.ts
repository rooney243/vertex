'use server'

import prisma from "@/lib/prisma"

export const addTag=async(title:string)=>{

    const add=await prisma.tag.create({
        data:{
            title
        }
    })

    return add.id

}