'use server'

import prisma from "@/lib/prisma"

export const deleteRequest=async(requestId :string)=>{

const deletedSuccess=await prisma.requests.delete({
    where:{
        id:requestId
    },
include:{
    // AdminResponsess:true,
    RequestAttachments:true,
    user:true
}    
})

return deletedSuccess
}