'use server'

import prisma from "@/lib/prisma"
import { addRevenueSetting } from "./add-revenue-setting"
import { Prisma } from "@prisma/client"

interface editRevenueType{
    id:string
    platformShare:number
}

export const editRevenueSetting=async(editRevenueData:editRevenueType,tx: Prisma.TransactionClient)=>{

const {id,platformShare}=editRevenueData

const hasEditRevenue=await prisma.revenueSettings.count()

if(hasEditRevenue)
{
const editRevenueSetting=await tx.revenueSettings.update({
        data:{
            platformShare
        },
        where:{
            id
        }
    })


return editRevenueSetting

}
else{
const addRevenueSettings=await addRevenueSetting(platformShare)
return addRevenueSettings
}

    
}