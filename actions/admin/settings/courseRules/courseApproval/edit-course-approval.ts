import prisma from "@/lib/prisma"
import { addCourseApproval } from "./add-course-approval"
import { Prisma } from "@prisma/client"

export const editCourseApproval=async(editedData:{
    id?:string,
    requireApproval:boolean
},tx: Prisma.TransactionClient)=>{


    const findCourseApproval=await prisma.courseApproval.count()

if(findCourseApproval > 0)
{

    const {id,requireApproval}=editedData

    
const editCourseApproval=await tx.courseApproval.update({
  data:{
    requireApproval
  },
    where:{
        id
    }

})


return editCourseApproval

}
else{


    const add=addCourseApproval(editedData?.requireApproval ?? false)
    return add
}



}