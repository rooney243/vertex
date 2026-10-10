'use server'
import prisma from "@/lib/prisma";
import { getEnrollment } from "../enrollment/get-enrollment";

export const getWatchLesson=async(idLesson:string)=>{


const lessonData=await prisma.lesson.findFirst({
    where:{
        id:idLesson
    },include:{
        questions:{
            select:{
                id:true
            }
        },
        section:{
            select:{
                courseId:true
            }
        }
    }
})


if(!lessonData)
{
    throw new Error('no data was found')
}



const isEnrolled=await getEnrollment(lessonData.section.courseId)

return {
    data:{
    ...lessonData,
    videoURL:lessonData.videoURL ?? '',
    attachment:lessonData.attachment ?? '',
    description:lessonData.description ?? ''
} ,isEnrolled:isEnrolled}

}
