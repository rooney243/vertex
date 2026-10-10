'use server'

import prisma from "@/lib/prisma"

export const getTeachersCount = async (status: string) => {
  
  const where: {
    approvalStatus?: "APPROVED";
    accountStatus?: string;
   } = {
    approvalStatus: "APPROVED",
  }

  if (status?.toLowerCase() !== "all") {
    where.accountStatus = status?.toUpperCase()
  }

  return prisma.instructor.count({
    where,
  })
}