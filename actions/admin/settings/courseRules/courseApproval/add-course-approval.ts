'use server'

import prisma from "@/lib/prisma"

export const addCourseApproval=async(requireApproval:boolean)=>{

const add=await prisma.courseApproval.create({
    data:{
        requireApproval
    }
})



}