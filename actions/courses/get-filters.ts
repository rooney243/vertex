'use server'

import prisma from "@/lib/prisma"

export const getFilters=async(categoryId:string)=>{

    const category=await prisma.category.findFirst({where:{
    id:categoryId

}
})

const subCategories=await prisma.subCategory.findMany({
    where:{
        categoryId,
        courses:{
            some:{
            }
        }
    }
})


const tags = await prisma.tag.findMany({
  where: {
    tags: {
      some: {},
    },
  },
})

const freeCourses = await prisma.course.count({
  where: {
    price: 0,
    subCategory: {
      categoryId,
    },
  },
})

const paidCourses = await prisma.course.count({
  where: {
    price: {
      gt: 0,
    },
    subCategory: {
      categoryId,
    },
  },
})
return {category,subCategories,tags, hasFreeCourses: freeCourses > 0,
  hasPaidCourses: paidCourses > 0,}
}