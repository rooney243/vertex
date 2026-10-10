'use server'

import prisma from "@/lib/prisma"
import { getSession } from "../session/get-session"

export const getAllNotification=async()=>{

const session=await getSession()

const   getNotif=await prisma.notification.findMany({
    where:{
        userId : session?.session.userId
    },orderBy: {
      createdAt: "desc",
    },
})


const notifications=getNotif.map(noti=>({
    ...noti,
    link:noti.link ?? ''
}))

return notifications

}