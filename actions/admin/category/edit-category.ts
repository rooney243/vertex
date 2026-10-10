'use server'

import prisma from "@/lib/prisma"

interface categoryDataType{
    id:string,
    title:string,
}

export const editCategory = async (categoryData: categoryDataType) => {

const editCat=await prisma.category.update({
    where:{
        id:categoryData.id
    },
    data:{
        title:categoryData.title
    }})

return editCat

}