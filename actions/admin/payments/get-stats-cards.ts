'use server'

import prisma from "@/lib/prisma"

export const getStatsCards =async()=>{

    const totalPayment=await prisma.payment.count()
    
    const  totalRevenue=await prisma.payment.aggregate({
        _sum:{
            paymentAmount:true

        },
        where:{
            paymentStatus:'PAID'
        }

    })

    const totalSuccesedPayments=await prisma.payment.count({
        where:{
            paymentStatus:'PAID'
        }
    })

    const totalPendingPayments=await prisma.payment.count({
        where:{
            paymentStatus:'PENDING'
        }
    }) 


    return {
        totalPayment,
        totalRevenue:totalRevenue._sum.paymentAmount,
        totalSuccesedPayments,
        totalPendingPayments
    }

}