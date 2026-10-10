'use server'

import prisma from "@/lib/prisma"

export const getCoursePricing=async()=>{

const coursePricing=await prisma.coursePricing.findFirst()


return {
    id:coursePricing?.id ?? '',
    MaxPrice:Number(coursePricing?.MaxPrice ?? 0),
    minPrice:Number(coursePricing?.minPrice ?? 0) ,
    allowFreeCourses:coursePricing?.allowFreeCourses ?? false,
    allowPaidCourses:coursePricing?.allowPaidCourses ?? false,
}

}