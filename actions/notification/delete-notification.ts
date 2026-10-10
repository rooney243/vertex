'use server'

import prisma from "@/lib/prisma"

export const deleteNotification=async(notificationId:string)=>{

    const deleteNoti=await prisma.notification.delete({
        where:{
            id:notificationId
        }
    })

return deleteNoti

}