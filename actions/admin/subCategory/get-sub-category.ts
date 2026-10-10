'use server'

import prisma from "@/lib/prisma"

export const getSubCategories=async(categoryId:string)=>{

const categories=await prisma.subCategory.findMany({
    where:{
        categoryId
    }
})

return categories

}