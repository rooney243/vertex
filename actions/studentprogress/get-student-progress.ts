'use server'

import prisma from "@/lib/prisma"
import { getEnrollment } from "../enrollment/get-enrollment"

interface dataType{
    lessonId:string,
    idCourse:string
}
export const getStudentProgress = async (data:dataType) => {  


    
const enrollment=await getEnrollment(data.idCourse)
const findData=await prisma.studentProgress.findFirst({
    where:{
        enrollmentId:enrollment?.id,
        lessonId:data.lessonId
    }
})

return findData
    
 }