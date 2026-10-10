'use server'

import prisma from "@/lib/prisma"


import { NotificationType } from "@prisma/client";

interface notificationDataType{
userId:string,
title:string,
message:string,
link?:string,
type: NotificationType
}

export const addNotification=async(notificationData:notificationDataType)=>{


   const addNotif=await prisma.notification.create({
            data:{
                ...notificationData
            }
   })

   return addNotif
}