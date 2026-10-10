'use server'

import prisma from "@/lib/prisma"
import { getSession } from "../session/get-session"


export const getUnreadNotification=async()=>{

  const session = await getSession()

  if (!session?.session?.userId) {
    throw new Error("Unauthorized")
  }

  return await prisma.notification.count({
    where: {
      userId: session.session.userId,
      readAt: null,
    },
  }) 
    
}