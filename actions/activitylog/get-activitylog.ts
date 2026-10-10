'use server'

import prisma from "@/lib/prisma"
import { formatDistanceToNow } from "date-fns"

export const getActivityLog=async()=>{

const activity=await prisma.activityLog.findMany({
include:{
    admin:true
}

})    




return [...activity.map((i=>{ return(
 {  
    name:i.admin.name,
    timeAgo: `asked ${formatDistanceToNow(new Date(i?.createdAt))} ago`,
    action:i.action,
    details:i.details,
    itemType:i.itemType,
    itemId:i.itemId,
    adminId:i.adminId,
    id:i.id,
 }   
)}))]
}