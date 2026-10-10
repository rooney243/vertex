'use server'
import prisma from "@/lib/prisma"
import { getEnrollment } from "../enrollment/get-enrollment"



interface dataType{
    
            idCourse: string
            lessonId: string
            isPassed: boolean
            type: "project" | 'lesson' 
            NextlessonId: string
        order?:number
}
export const createStudentProgress = async (data:dataType) => {
    // هنا تضع الـ Action الخاص بك لتحديث تقدم الطالب



    
const enrollment=await getEnrollment(data.idCourse)

if(!enrollment)
{
    throw new Error('the student has no enrollment')
}

const findData=await prisma.studentProgress.findFirst({
    where:{
        enrollmentId:enrollment?.id,
        lessonId:data.lessonId,
    },
    
})

if(findData){
    const attempts= Number(findData?.attempts ?? 0)  + 1
    
   if(findData.isCompleted===false)
    {

        if(data?.isPassed)
        {

            await prisma.studentProgress.update({
            data:{
            isCompleted:true,
            attempts
            },
            where:{
                enrollmentId_lessonId: {
                enrollmentId: enrollment?.id,
                lessonId: data.lessonId,}
            }})



        }
        else{
            await prisma.studentProgress.update({
            data:{
            isCompleted:false,
            attempts

            },
            where:{
                enrollmentId_lessonId: {
                enrollmentId: enrollment?.id,
                lessonId: data.lessonId,}
            }})
        }

    } 

}


//there is no data in student progress table for this lesson and enrollment

else if(data.order===1){
    //first lesson
    await prisma.studentProgress.create({
        data:{
        enrollmentId:enrollment?.id,
        lessonId:data.lessonId,
        watchTime:'0',
        isCompleted:true,
        attempts:1
    }
    })

}

if(data.type==='lesson'||data.type==='project')
{
    // add the next lesson to the student progress table
const nextLessonProgress = await prisma.studentProgress.findFirst({
    where: {
      enrollmentId: enrollment?.id,
      lessonId: data.NextlessonId,
    },
  })

  if (!nextLessonProgress && data.NextlessonId) {
 
        const dataa=await prisma.studentProgress.create({
        data:{
        enrollmentId:enrollment?.id,
        lessonId:data.NextlessonId,
        watchTime:'0',
        attempts:0,
        isCompleted:false
    }
    })

    return dataa
  }
}


} 

