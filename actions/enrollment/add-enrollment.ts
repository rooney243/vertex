'use server'

import prisma from "@/lib/prisma";
import { getEnrollment } from "../enrollment/get-enrollment";
import { getSession } from "../session/get-session";
import { addActivityLog } from "../activitylog/add-activitylog";
import { addNotification } from "../notification/add-notification";
import { editCourse } from "../teacher/course/edit-course";
import { getCourse } from "../course/get-course";

export const createEnroll=async(idCourse:string)=>{

    const session=await getSession();


    if(!session)
    {
        throw new Error('not sign in')
    }
    const hasEnrolled=await getEnrollment(idCourse)

   
if(!hasEnrolled )
{

    const enrollment=await prisma.enrollment.create({
        data:{
            course:{
                  connect:{
                    id:idCourse
                  }  
            },
            user:{
                connect:{
                    id:session?.session.userId
                }
            }
        },
        include:{
            course:{
                include:{
                    instructor:{
                        select:{
                            userId:true
                        }
                    }
                }
            }
            
        }
    })
    

    const course=await getCourse(idCourse)
await editCourse({enrollmentCount:(Number(course?.enrollmentCount) + 1),id:idCourse })


await addNotification({
   message:'New Enrollment Student',
   title:`A new student has enrolled in your course ${enrollment.course.title}.`,
   type:'NEW_ENROLLMENT',
   userId:enrollment.course.instructor.userId,
   link:'/' 
})


    await addActivityLog({
            adminId:session?.user.id,
            itemId:session?.user.id,
            itemTitle:enrollment.course.title,
            action:'enrolled',
            details:`${session?.user?.name} enrolled ${enrollment.course.title} course`,
            itemType:'enroll',
            
    })
 


return {message:'enrolled success', enroll:true , id:enrollment.id!}

}
   return {
  status: "already_enrolled",
  message: "You are already enrolled in this course.",
  enroll: true
}
}
