'use server'

import prisma from "@/lib/prisma"

export const getCourseApprovalForTeacher=async()=>{

const requireApprovalData=await prisma.courseApproval.findFirst()


  if (!requireApprovalData) {
    throw new Error("Course approval setting is not configured")
  }

return{
    approvalStatus:requireApprovalData?.requireApproval,

}

}