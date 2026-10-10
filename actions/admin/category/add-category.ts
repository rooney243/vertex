'use server'

import prisma from "@/lib/prisma"

export const addCategory=async(title:string)=>{





const category=await prisma.category.create({
    data:{
        title
}})
return category


}