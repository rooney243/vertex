'use server'

import prisma from "@/lib/prisma"

export const addSubCategory=async(title:string,categoryId:string)=>{


const slug=title?.toLowerCase().replace(/\s+/g, '-')


    const subCategory=await prisma.subCategory.create({
        data:{
            title,
            slug,
            category:{
                connect:{
                    id:categoryId
                }
            }
        }
    })

    return subCategory

}