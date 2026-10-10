'use server'

import { getSession } from "@/actions/session/get-session"
import prisma from "@/lib/prisma"

export  const getStatsCards=async()=>{

const session=await getSession()


const enrolledCount=await prisma.course.count(
    {where:{
        enrollments:{
            some:{
                userId:session?.user.id
            }
        }
    }
}
)

const CourseIDs=await prisma.course.findMany({
    where:{
        enrollments:{
            some:{
                userId:session?.user.id
            }
        }
    }
})


// const courseBoolean = await Promise.all(
//   CourseIDs.map(async (courseId) => {
//     const lessonCount = await prisma.lesson.count({
//       where: {
//         section: {
//           course: {
//             id: courseId.id,
//           },
//         },
//       },
//     })

//     const progressCount = await prisma.studentProgress.count({
//       where: {
//         enrollment:{
//             userId: session?.user.id
//         },
//         lesson: {
//           section: {
//             courseId: courseId.id,
//           },
//         },
//         isCompleted: true,
//       },
//     })

//     return {
//       courseId: courseId.id,
//       courseName:courseId.title,
//       courseImage:courseId.image,
//       completed: lessonCount === progressCount,
//     }
//   })
// )

let completedCount = 0
let inProgressCount = 0

for (const course of CourseIDs) {
  const lessonCount = await prisma.lesson.count({
    where: {
      section: {
        course: {
          id: course.id,
        },
      },
    },
  })

  const progressCount = await prisma.studentProgress.count({
    where: {
      enrollment: {userId:session?.user?.id},
      lesson: {
        section: {
          courseId: course.id,
        },
      },
      isCompleted: true,
    },
  })

  if (lessonCount === progressCount) {
    completedCount++
  } else {
    inProgressCount++
  }
}






return {
    enrolledCount,completedCount,inProgressCount,certificate:0

}
}