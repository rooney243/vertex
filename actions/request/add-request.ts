'use server'

import prisma from "@/lib/prisma"
import { getSession } from "../session/get-session"
import { getCourse } from "../course/get-course"
import { getLesson } from "../teacher/lesson/get-lesson"
// import { getAssignment } from "../teacher/assignmnet/get-assignment"

type RequestTargetType = 'course' | 'lesson' | 'project' | 'upgrade'

export const addRequest = async (
  targetType: RequestTargetType,
  targetId: string
) => {



  
  const session = await getSession()

  if (!session?.user?.id) {
    throw new Error('Unauthorized')
  }

  let fileURL: string | null = null

  if (targetType === 'course') {
    const course = await getCourse(targetId)
    fileURL = course?.image ?? null
  }

  if (targetType === 'project') {
    const assignment = await getLesson(targetId)
    fileURL = assignment?.attachment ?? null
  }

  if (targetType === 'lesson' ) {
    const lesson = await getLesson(targetId)
    fileURL = lesson?.videoURL ??  lesson?.attachment ?? null
     if (!fileURL) {
    throw new Error('No attachment found for this target')
  }
  }

  if(targetType === 'upgrade')
  {
    const upgrade=await prisma.instructor.findFirst({
        where:{
            id:targetId
        },
        select:{
            cvFile:true
        }
    })
    fileURL=upgrade?.cvFile ?? null

     if (!fileURL) {
    throw new Error('No attachment found for this target')
  }
  }

 

  const add = await prisma.requests.create({
    data: {
      targetId,
      targetType,
      user: {
        connect: {
          id: session.user.id
        }
      },
      RequestAttachments: {
        create: {
          fileURL:fileURL || ''
        }
      }
    }
  })

  return add
}