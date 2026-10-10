
'use server'

import { getSession } from "@/actions/session/get-session"
import prisma from "@/lib/prisma"

export const getMyCourses = async (type:'all'|'progress'|'completed') => {


    
    const session = await getSession()

  const myCourses = await prisma.course.findMany({
    where: {
      enrollments: {
        some: {
          userId: session?.user?.id,
        },


    },

    },
    include: {
      instructor: {
        include: {
          user: true,
        },
      },
      sections: {
        include: {
          lessons: {
            select: {
              id: true,
            },
          },
        },
      },
    },
  })

  const progress = await prisma.studentProgress.findMany({
    where: {
      enrollment: {
        userId: session?.user?.id,

    },
      isCompleted: true,
    },
    select: {
      lessonId: true,
    },
  })

  const completedLessonIds = new Set(
    progress.map((item) => item.lessonId)
  )

const filteredMyCourses = myCourses.map((course) => {
  const lessonIds = course.sections.flatMap(
    (section) => section.lessons.map((lesson) => lesson.id)
  )

  const totalLessons = lessonIds.length

  const completedLessons = lessonIds.filter((lessonId) =>
    completedLessonIds.has(lessonId)
  ).length

  const progressPercentage =
    totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0

  return {
    id: course.id,
    title: course.title,
    instructorName: course.instructor?.user?.name,
    image: course.image ?? '',
    isCompleted:
      progressPercentage === 100 ? 'completed' : 'not completed' as "completed" | "in-progress",
    progress: progressPercentage,
  }
})

const result = filteredMyCourses.filter((course) => {
  if (type === 'all') {
    return true
  }

  if (type === 'progress') {
    return course.progress > 0 && course.progress < 100
  }

  if (type === 'completed') {
    return course.progress === 100
  }

  return true
})

return result
}