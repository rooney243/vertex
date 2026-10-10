'use server'

import prisma from "@/lib/prisma";

export const getRequest=async(id:string)=>{



    let request=null;

  
        request=await prisma.requests.findFirst({
            where:{
                id
            },
            include:{
                RequestAttachments:true,
                user:true,
                
            }
        })


        return {
            id:request?.id,
            targetId:request?.targetId,
            targetType:request?.targetType
        }
    
}