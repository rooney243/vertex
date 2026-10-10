'use server'

import { addActivityLog } from "@/actions/activitylog/add-activitylog"
import { getSession } from "@/actions/session/get-session"
import prisma from "@/lib/prisma"

interface sectionDataType{
    courseId:string,
    title:string
}
export const addSection=async(sectionData:sectionDataType)=>{

const session=await getSession()


const {courseId,title}=sectionData

const lastSection=await prisma.section.findFirst({
    where:{
        courseId
    },
    orderBy: {
                order: "desc",
            },

})

const nextOrder = (lastSection?.order ?? 0) + 1;

const addedSection=await prisma.section.create({
    data:{
        title,
        course:{
            connect:{
                id:courseId
            }
        },
        order:nextOrder
    },
    select:{
        id:true,
        title:true
    }

})

   const addToHistory=await addActivityLog({
            adminId:session?.user.id,
            itemId:addedSection.id,
            itemTitle:addedSection.title,
            action:'created',
            details:`created section`,
            itemType:'section',
            
    })
 

return addedSection.id
}
