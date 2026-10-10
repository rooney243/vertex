'use server'

import prisma from "@/lib/prisma"

export const getCoursePricingForTeacher=async()=>{


const coursePricing=await prisma.coursePricing.findFirst()

  if (!coursePricing) {
    throw new Error("Course Pricing setting is not configured")
  }
return{
    allowFreeCourses:coursePricing?.allowFreeCourses,
    allowPaidCourses:coursePricing?.allowPaidCourses,
    maxPrice:coursePricing?.MaxPrice,
    minPrice:coursePricing?.minPrice

}

}