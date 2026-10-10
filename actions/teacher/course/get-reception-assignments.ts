'use server'
import prisma from "@/lib/prisma";

export const getReceptionAssignments=async(assignmentId:string)=>{

const submission=await prisma.submission.findMany(
    {
        where:{
            lessonId:assignmentId,

        },
        select:{
            // assignment:true,
            lesson:true,
            id:true,
            fileURL:true,
            feedBack:true,
            createdAt:true,
            lastSubmittedAt:true,
            submissionDate:true,
            grade:true,
            enrollment:true,
            updatedAt:true,
        }
    }
)

    
return submission
}