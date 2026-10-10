'use server'

import prisma from "@/lib/prisma"

export const getPlatform=async()=>{

const getPlatform=await prisma.platform.findFirst()

if(!getPlatform)
    return null


return getPlatform

}