'use server'

import prisma from "@/lib/prisma";

export const markNotificationAsRead = async (id: string) => {
  return await prisma.notification.update({
    where: {
      id
    },
    data: {
      readAt:new Date(),
      
    }
  });
};