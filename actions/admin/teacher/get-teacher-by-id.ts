'use server'

import prisma from "@/lib/prisma"

export const getTeacherById=async(teacherId:string,page:number,limit:number)=>{


    
const teacher =await prisma.instructor.findFirst({
    where:{
        id:teacherId
    },
    include:{
        courses:{
            take:limit,
            skip:(page-1)*limit,
            include:{
                _count:{
                    select:{
                        enrollments:true
                    }
                }
            }
        },
        user:true
    }
})


if (!teacher) {
  throw new Error("Teacher not found")
}


if(!teacher.approvalDate)
{
    throw new Error ("SomeThing wrong woth the approvement ")
}
return {
    id:teacher?.id,
    name:teacher?.user.name,
    image:teacher?.user.image ?? '',
    email:teacher?.user.email,
    data:{
    page:page,
    totalPages:Math.ceil(Number(teacher?.courses.length) / limit),
    courses:teacher?.courses,    
    },
    courseCount:teacher?.courses.length,
    cvFile:teacher?.cvFile,
    bio:teacher?.bio,
    aprrovalStatus:teacher?.approvalStatus,
    aprrovalDate:teacher?.approvalDate,
    specialization:teacher?.specialization,
    userId:teacher?.userId,
    createdAt: teacher?.user.createdAt,
    updatedAt: teacher?.user.updatedAt,
    accountStatus:teacher?.accountStatus as "ACTIVE" | "DISABLE"
}
}