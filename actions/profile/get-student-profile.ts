'use server'

import prisma from "@/lib/prisma"
import { getSession } from "../session/get-session"

export const getStudentProfile=async()=>{

const session=await getSession()

if(!session)
{
    throw new Error('sign in')
}
const completedCourses= await prisma.course.findMany({  
where:{
enrollments:{
    some:{
        userId:session?.user.id,
        status:'Completed'
    }
},

}

})


const enrolledCourses= await prisma.course.findMany({
    where:{
    enrollments:{ 
        some:{
            userId:session?.user.id,
            status:'Enrolled',
       
        }
    }
    
},
include:{
    sections:{
      select:{
        _count:{
            select:{
                // Assignments:true,
                lessons:true
            }
        }
      }
    }
    ,
  enrollments: {
      where: { userId: session?.user.id },
      select: {
        _count:{
select:{
StudentProgresses: {
          where: { isCompleted: true },
        },


}            
        }
        
      }
    }}

})

const enrolledCoursessWithProgress=enrolledCourses.map(
    course=>{
        return (
            {
                id:course.id,
                image:course.image!,
                instructor_id:course.instructor_id,
                title:course.title,
                description:course.description,
                progress:(
                    course.enrollments[0]._count.StudentProgresses
                    /
                    course.sections.reduce((acc,section)=>{
                        const lessonsCount = section._count.lessons || 0;
                        const assignmentsCount = 0
                        // section._count.Assignments || 0;
  
                         return acc + lessonsCount + assignmentsCount;
                        },0)) *100 || 0,
                
            }
        )
    }
)

return {
    user:session?.user,
   completedCourses: completedCourses.map(course => ({
        id: course.id,
        image: course.image!,
        title: course.title,
        progress: 100,
    })),
    enrolledCourses:[...enrolledCoursessWithProgress],
    
}

}