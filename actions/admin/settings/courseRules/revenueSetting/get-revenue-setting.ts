'use server'

import prisma from "@/lib/prisma"

export const getRevenueSetting=async()=>{
    const getRevenueSetting=await prisma.revenueSettings.findFirst() 


    return {
        id:getRevenueSetting?.id ?? '',
        platformShare:getRevenueSetting?.platformShare ?? 0
    }
}