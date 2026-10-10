'use server'

import prisma from "@/lib/prisma"
import { addCoursePricing } from "./add-course-pricing"
import { Prisma } from "@prisma/client"


interface editedDataType{
    id:string
    allowFreeCourses:boolean
    allowPaidCourses:boolean
    MaxPrice:number
    minPrice:number
}


export const editCoursePricing=async(editedData:editedDataType,tx: Prisma.TransactionClient)=>{

const {id,allowFreeCourses,allowPaidCourses,MaxPrice,minPrice}=editedData

const findData=await prisma.coursePricing.count()

if(findData > 0)
{
   const editCoursePricing=await tx.coursePricing.update({
    data:{
        allowFreeCourses ,
        allowPaidCourses,
        MaxPrice:String(MaxPrice),
        minPrice:String(minPrice)   
    },
    where:{
        id
    }
  }) 
    

  return editCoursePricing

}
else{

  const addCourse=await addCoursePricing({allowFreeCourses,allowPaidCourses,MaxPrice,minPrice})

  return addCourse

}


 }