'use server'

import prisma from "@/lib/prisma"

interface dataCoursePricingType{
    allowFreeCourses:boolean
    allowPaidCourses:boolean
    MaxPrice:number
    minPrice:number
}

export const addCoursePricing=async(dataCoursePricing:dataCoursePricingType)=>{

    const {allowFreeCourses,allowPaidCourses,MaxPrice,minPrice}=dataCoursePricing

const add=await prisma.coursePricing.create({
data:{
   allowFreeCourses:allowFreeCourses ?? false,
allowPaidCourses:allowPaidCourses ?? false,
MaxPrice:String(MaxPrice ?? 2 + minPrice)  ,
minPrice:String(minPrice ?? 0 ) 
}
})

return add
}