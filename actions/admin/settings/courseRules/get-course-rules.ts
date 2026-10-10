'use server'

import { getCourseApproval } from "./courseApproval/get-course-approval"
import { getCoursePricing } from "./coursePricing/get-course-pricing"
import { getRevenueSetting } from "./revenueSetting/get-revenue-setting"
import { getCourseRequirement } from "./courseRequirement/get-course-requirement"

export const  getCourseRules =async()=>{
 

    const courseApproval=await getCourseApproval()

        const coursePricing=await getCoursePricing()
        const revenueplatform=await getRevenueSetting() 
        const courseRequirements=await getCourseRequirement()

    return {courseApproval,coursePricing,revenueplatform,courseRequirements}
}