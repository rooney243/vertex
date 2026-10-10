'use server'
import { addActivityLog } from "@/actions/activitylog/add-activitylog"
import { getSession } from "@/actions/session/get-session"
import prisma from "@/lib/prisma"


interface sectionDataType{
    sectionId:string
    title:string
    description?:string
}
export const updateSection=async(sectionData:sectionDataType)=>{

   const session=await getSession()
 

const{sectionId,...updateSection}=sectionData


const section=await prisma.section.update({
    data:{
            ...updateSection,

},where:{
    id:sectionId
},

select:{
    id:true,
    title:true
}
})

  await addActivityLog({
            adminId:session?.user.id,
            itemId:section.id,
            itemTitle:section.title,
            action:'updated',
            details:`updated section`,
            itemType:'section',
            
    })
 


}
