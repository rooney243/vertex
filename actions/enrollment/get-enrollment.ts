import prisma from "@/lib/prisma";
import { getSession } from "../session/get-session";

export const getEnrollment=async(idCourse:string)=>{

    const data=await getSession();


    const enroll =await prisma.enrollment.findFirst({
        where:{
            courseId:idCourse,
            userId:data?.session?.userId,
            
        },
        include:{
            StudentProgresses:{
                where:{
                    enrollment:{
                        courseId:idCourse,
                        userId:data?.session.userId,
                    }
                }
            }
        }

    })

await prisma.studentProgress.findFirst({
  where: {
    enrollmentId: enroll?.id,
    // إذا كنت تريد آخر نشاط في كورس محدد:
    lesson: {
      section: {
        courseId: idCourse 
      }
    }
  },
  orderBy: {
    updatedAt: 'desc', // نستخدم updatedAt لنعرف آخر درس "تفاعل" معه، حتى لو لم يكمله
  },
  include: {
    lesson: true // عشان تجيب بيانات الدرس (العنوان، الفيديو، إلخ) مع السجل
  }
});




    // return {enroll,lastActivity}
return enroll
}

