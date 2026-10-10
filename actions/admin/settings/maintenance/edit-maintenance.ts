'use server'

import prisma from "@/lib/prisma"
import { addMaintenance } from "./add-maintenance"

interface editMaintenanceType{
    id:string
    enabled:boolean
    message:string
    endTime:Date
}

export const editMaintenance=async(updatedData:editMaintenanceType)=>{

const{id,enabled,message,endTime}=updatedData

const hasMaintenance=await prisma.maintenanceSettings.count()
if(hasMaintenance > 0)
{
await prisma.maintenanceSettings.update({
    data:{enabled,message,
            endTime: endTime ? new Date(endTime) : null,
    },
    where:{
        id
    }
})

return {status:true,message:'well done'}

}
else{

    const addMainance=await addMaintenance({enabled,message,endTime})
    return  {status:true,message:'well done added' , add:addMainance}
}


}