'use server'

import prisma from "@/lib/prisma";
import { editCourseApproval } from "./courseApproval/edit-course-approval";
import { editCoursePricing } from "./coursePricing/edit-course-pricing";
import { editRevenueSetting } from "./revenueSetting/edit-revenue-setting";
import { editCourseRequirements } from "./courseRequirement/edit-course-requirement";
interface updateRolesType{
    courseApproval:{
        id:string
        requireApproval:boolean
    }
    coursePricing:{
    id:string
    allowFreeCourses:boolean
    allowPaidCourses:boolean
    MaxPrice:number
    minPrice:number
}
    revenueplatform:{
        id:string
        platformShare:number
    }
    courseRequirements:{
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
}
export const editCourseRules=async(updateRolesData:updateRolesType)=>{


    await prisma.$transaction(async(tx)=>{

        await editCourseApproval(updateRolesData?.courseApproval,tx)
await editCoursePricing(updateRolesData?.coursePricing,tx)
await editCourseRequirements(updateRolesData?.courseRequirements,tx)
await editRevenueSetting(updateRolesData?.revenueplatform,tx)

})


}