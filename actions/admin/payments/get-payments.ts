'use server'

import prisma from "@/lib/prisma"

export const getPayments=async()=>{


   const payments=await prisma.payment.findMany(
    {
    where:{
        paymentStatus:'PAID'
    }
   }
) 




}