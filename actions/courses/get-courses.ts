'use server'

import prisma from "@/lib/prisma"
import { Prisma } from "@prisma/client"


export const getCourses=async(sort:'price'|'rating'|'enrolled',page:number,limit:number,categoryId:string,  filters: {
    subCategories: string[]
    tags: string[]
    prices: string[]
  })=>{




 const orderBy:Prisma.CourseOrderByWithRelationInput =
    sort === 'price'
      ? { price: 'asc' }
      : sort === 'rating'
        ? { averageRating: 'desc' }
        : sort === 'enrolled'
          ? { enrollmentCount: 'desc' }
          : {}


const courses = await prisma.course.findMany({
  take: limit,

  where: {
    status: "PUBLISHED",

    subCategory: {
      categoryId,

      ...(filters.subCategories.length > 0 && {
        id: {
          in: filters.subCategories,
        },
      }),
    },

    ...(filters.tags.length > 0 && {
      courses: {
        some: {
          tagId: {
            in: filters.tags,
          },
        },
      },
    }),

    ...(filters.prices.length > 0 &&
      filters.prices.length < 2 && {
        price: filters.prices.includes("free")
          ? null
          : { not: null },
      }),
  },

  include: {

    instructor: {
      include: {
        user: true,
      },
    },

    courses: {
      include: {
        tag: true,
      },
    },
  },

  skip: (page - 1) * limit,

  orderBy,
})


const coursesCount=await prisma.course.count({
        where:{
        status:'PUBLISHED'
    },
})


const totalPages = Math.ceil(coursesCount / limit)


const editedCourses=courses?.map((course)=>({
id:course?.id,
title:course?.title,
subtitle:course?.subtitle,
price:course?.price,
enrollmentCount:course?.enrollmentCount,
image:course?.image,
averageRating:course?.averageRating,
instructor:{
    id:course?.instructor_id,
    name:course?.instructor?.user?.name,
    image:course?.instructor?.user?.image
},
tags:course?.courses?.map((item) => item.tag)
}))


return {page,totalPages, courses:editedCourses,totalCourses:coursesCount}
}