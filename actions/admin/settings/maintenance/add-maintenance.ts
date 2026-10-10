'use server'

import prisma from "@/lib/prisma"


interface maintenanceDataType{ 
    message: string;
     enabled: boolean
      endTime: Date
     }
     
export const addMaintenance=async(maintenanceData: maintenanceDataType)=>{

const{message,enabled,endTime}=maintenanceData


const add=await prisma.maintenanceSettings.create({
    data:{
        message,
        enabled,
        endTime
    }
})

return add

}