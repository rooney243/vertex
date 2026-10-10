'use server'

import prisma from "@/lib/prisma"

export const getMaintenance=async()=>{

const getMaintenacne=await prisma.maintenanceSettings.findFirst()

return getMaintenacne
}