'use server'

import { getSession } from "@/actions/session/get-session";
import prisma from "@/lib/prisma";
import { addNotification } from "@/actions/notification/add-notification";



export const handleUpgradeRequest=async(id :string
    , status :string
    ,instructorId :string
    ,   review?:string
)=>{

const session=await getSession()
    

if (!session?.user?.id) {
  throw new Error("يجب تسجيل الدخول أولاً لإتمام هذه العملية");
}


const request=await prisma.requests.update({
    where:{
        id
    },
    data:{
        reason:review,
        status:status,
        reviewedAt:new Date(),
    }
})



if(request.status==='APPROVED')
{

    const editInstructor=await prisma.instructor.update({
    data:{
           approvalStatus: status,
           approvalDate:new Date
    },
    where:{
            id:instructorId
    },
    select:{
        userId:true
    }
})

     await prisma.user.update({
            where: {
                id: editInstructor.userId
            },
            data: {
                role: 'teacher'
            }
        });

        await addNotification({
            title: "Instructor Request Approved",
            message: "Congratulations! Your request to become an instructor has been approved.",
            type: "INSTRUCTOR_REQUEST_APPROVED",
            link: "channel",
            userId: editInstructor.userId,
        });
        

}
else{

       const editInstructor=await prisma.instructor.update({
    data:{
           approvalStatus: status,
        //    approvalDate:new Date
    },
    where:{
            id:instructorId
    }
})
    // const deleted=await deleteInstructor(instructorId)


                await addNotification({
                title: "Instructor Application Update",
                message: "Unfortunately, your instructor application was not approved at this time.",
                type: "INSTRUCTOR_REQUEST_REJECTED",
                link: "channel",
                userId: editInstructor.userId,
            });

    
}



}