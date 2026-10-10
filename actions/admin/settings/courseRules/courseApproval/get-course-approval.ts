'use server'

import prisma from "@/lib/prisma"

export const getCourseApproval = async () => {
  const courseApproval = await prisma.courseApproval.findFirst()



  return {
    id:courseApproval?.id ?? '',
    requireApproval:courseApproval?.requireApproval ?? false
  }
}