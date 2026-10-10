'use server'

import prisma from "@/lib/prisma";
import { LessonStatus } from "@prisma/client";
export const reviewAssignmentSubmission=async(id:string, status:"APPROVED" | "REJECTED", instructorId:string,   review?:string
)=>{


const request=await prisma.requests.findFirst({
    where:{
        id
    }
})



await prisma.requests.update({
    where:{
            id:request?.id
    },
    data:{
        reason:review,
                reviewedAt:new Date(),
        status
    }
})


let lessonStatus:LessonStatus='PENDING'

if( status === 'APPROVED' )
{

    lessonStatus='PUBLISHED'

}
else if( status === 'REJECTED' ){

    lessonStatus='DRAFT'

}




await prisma.lesson.update({
    where:{
        id:request?.targetId
    },
    data:{
        status:lessonStatus
    }
})



// await addNotification({
//     title: "Assignment Published",
//     message: "Your assignment has been approved and published successfully.",
//     type: "",
//     link: "assignment",
//     userId: instructorId,
// });


}