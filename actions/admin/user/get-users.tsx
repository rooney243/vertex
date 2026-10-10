'use server'

import prisma from "@/lib/prisma"
import { formatDistanceToNow } from "date-fns";

export const getUsers=async(status:'active'|'disactive'|'all',page:number,limit:number)=>{



    
    const users=await prisma.user.findMany({
        where:{
            role:'user',
          ...(status!=="all") ? {accountStatus:status?.toUpperCase()} : {}
        },
        take:limit,
        skip:(Number(page) - 1) * limit
    })




const returendUsers=users.map(user=>{return(
    {   ...user,
        createdAt:formatDistanceToNow(user.createdAt)}
)})
const count =users.length;




    return {
        data:{
            users:returendUsers,
            page,
            totalPages:Math.ceil(count / limit)
        }
        ,
        count
        
    }
}