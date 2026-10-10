'use server'

import prisma from "@/lib/prisma"


interface EditInstructorData {
  id: string;
  bio?: string;
  specialization?: string;
  accountStatus?:"ACTIVE" | "DISABLE"
  approvalStatus?: "PENDING" | "APPROVED" | "REJECTED" ;
}
export const EditInstructor = async (dataInstructor: EditInstructorData) => {
  try {
    const { id, ...otherData } = dataInstructor

    const editedData = await prisma.instructor.update({
      where: {
        id,
      },
      data: {

        ...otherData,

        ...(otherData.approvalStatus === "APPROVED" && {
          approvalDate: new Date(),
        }),
      },
    })

    return editedData
  } catch (error) {
    console.error("EditInstructor error:", error)
    throw new Error("Failed to update instructor")
  }
}