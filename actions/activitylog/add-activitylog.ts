'use server'
import prisma from "@/lib/prisma"


interface dataType{
       adminId:string,
        itemId:string,
        action:string,
        details:string,
        itemType:string,
        itemTitle:string
}
export const addActivityLog=async(data:dataType)=>{

    const {
        adminId,
        itemId,
        action,
        details,
        itemType,
        itemTitle
    }=data


    await prisma.activityLog.create({
        data:{
            itemType,
            details,
            action,
            itemId,
            adminId,
            itemTitle

        }
    })

    

return true


}


