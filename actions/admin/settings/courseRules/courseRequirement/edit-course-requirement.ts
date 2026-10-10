'use server'

import prisma from "@/lib/prisma"
import { addCourseRequirement } from "./add-course-requirement"
import { Prisma } from "@prisma/client"


interface editRevenueType{
    id:string
    description:boolean
            image:boolean
            category:boolean
            section:boolean
            lesson:boolean
            quiz:boolean
            project:boolean
            tag:boolean
}

export const editCourseRequirements=async(editRevenueData:editRevenueType,tx: Prisma.TransactionClient)=>{

const {id,description,
            image,
            category,
            section,
            lesson,
            quiz,
            project,
            tag
}=editRevenueData


const requestRequire=await prisma.courseContentRequirements.count()

if(requestRequire>0){
const editCourseRequirements=await tx.courseContentRequirements.update({
        data:{
            description,
            image,
            category,
            section,
            lesson,
            quiz,
            project,
            tag
        },
        where:{
            id
        }
    })


return editCourseRequirements
}
else{

const add=await addCourseRequirement({description,
            image,
            category,
            section,
            lesson,
            quiz,
            project,
            tag})


return add

}
    
}