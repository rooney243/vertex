'use server'

import { getSession } from "@/actions/session/get-session";
import prisma from "@/lib/prisma";

export const getContinueLearning=async()=>{

const session=await getSession()
const lastProgress=await prisma.studentProgress.findFirst({
    where:{
        enrollment:{
            userId:session?.user?.id
        }
    },
    include:{
        lesson:{
            include:{
                section:true
            }
        },
        enrollment:{
            include:{
                course:true
            }
        }

    }
    ,
    orderBy:{
        updatedAt:'desc'
    }
})

if (!lastProgress) {
  return null;
}





const progress=await prisma.studentProgress.count({
    where:{
        lesson:{
            section:{
                courseId:lastProgress.enrollment.courseId
            }
        },
        isCompleted:true
    }
})

const lessonsCourseCount=await prisma.lesson.count({
    where:{
     section:{
        courseId:lastProgress?.enrollment?.courseId
     }   
    }
})


return {
    course:lastProgress?.enrollment?.course,
    lesson:lastProgress?.lesson,
    courseProgress:(progress*100)/lessonsCourseCount,
    section:lastProgress?.lesson?.section,
}


}