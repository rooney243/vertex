'use server'

import prisma from "@/lib/prisma"

export const getCoursesByCategory=async(categoryName:string)=>{


const courses=await prisma.course.findMany({
    where:{
        subCategory:{
            slug:categoryName
        },
        status:'PUBLISHED'
    },
    include:{
        instructor:{
            select:{
                user:{
                    select:{
                        name:true
                    }
                }
            }
        },
        subCategory:{
            include:{
                category:true
            }
        }
    }
})


const returnedCourses=courses.map(course=>(
    {       
         ...course,
        id:course.id,
        instructor_id:course.instructor_id,
        instructorName:course.instructor.user.name,
        image:course.image ?? '',
        subCategory:course.subCategory,
    }
))

return returnedCourses

}