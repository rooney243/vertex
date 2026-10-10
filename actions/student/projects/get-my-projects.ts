'use server'

import { getSession } from "@/actions/session/get-session"
import prisma from "@/lib/prisma"

export const getMyProjects = async (
  type: 'all' | 'pending' | 'completed'
) => {
  const session = await getSession()

  const submissions = await prisma.submission.findMany({
    where: {
      enrollment: {
        userId: session?.user?.id,
      },
    },
    include: {
      enrollment: {
        include: {
          user: true,
          course:{
            select :{
              title:true
            }
          }
        },
      },
      lesson: true,
    },
    orderBy: {
      lastSubmittedAt: 'desc',
    },
  })

  // آخر نسخة لكل مشروع
  const latestSubmissions = submissions.filter(
    (submission, index, self) =>
      index ===
      self.findIndex(
        (item) => item.lessonId === submission.lessonId
      )
  )

  // فلترة حسب حالة آخر نسخة
  const filteredSubmissions = latestSubmissions.filter((submission) => {
    if (type === 'pending') {
      return submission.grade === null
    }

    if (type === 'completed') {
      return submission.grade !== null
    }

    return true
  })
  
  return filteredSubmissions.map((project) => {

    const status: 'completed' | 'pending' =
    project.grade !== null ? 'completed' : 'pending'

    return{ id: project.lesson.id,
    image: project.lesson.image ?? '',
    title: project.lesson.title,
    grade: Number(project.grade),
    fileURL: project.fileURL,
    feedBack: project.feedBack ?? '',
    FeedBackUpdatedAt: project.updatedAt,
    submittedAt: project.lastSubmittedAt,
    courseName:project.enrollment.course.title,
    isPending:project.grade ? true : false ,
    status}
  })
}