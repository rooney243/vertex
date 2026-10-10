'use server'

import prisma from "@/lib/prisma"

export const deletSubCategory=async(id:string)=>{

const deleteSub=await prisma.subCategory.delete({
    where:{
        id
    }
})


}