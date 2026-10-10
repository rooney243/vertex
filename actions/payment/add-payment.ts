'use server'

import prisma from "@/lib/prisma";

export const addPayment=async(courseId:string , enrollmentId:string)=>{

const revenue = await prisma.revenueSettings.findFirst()

    const course = await prisma.course.findUnique({
 where:{id:courseId}
})
    const addPayments=await prisma.payment.create({
        data:{
 
            paymentAmount:course?.price ?? 0,
            platformFeeRate:revenue?.platformShare ?? 0,
            enrollment:{
                connect:{
                    id:enrollmentId
                }
            }
        }
    })

    return {status:addPayments.paymentStatus}
}