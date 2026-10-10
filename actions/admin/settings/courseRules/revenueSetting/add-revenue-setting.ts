'use server'

import prisma from "@/lib/prisma"


export const addRevenueSetting=async(platformShare:number)=>{

const addRevenue=await prisma.revenueSettings.create({
    data:{
            platformShare
    }
})

return addRevenue

}