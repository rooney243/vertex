'use server'

import prisma from "@/lib/prisma"

export const getSubcategoryBySlug=async(slug:string)=>{

    const slugCategory=await prisma.subCategory.findFirst({
        where:{
            slug
        },
        include:{
            category:true
        }
    })

    const activeCategory=await prisma.category.findFirst({
        where:{
            id:slugCategory?.categoryId
        },
        include:{
            subCategories:true
        }
    })



    return {slugCategory,activeCategory}
}