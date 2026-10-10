'use server'

import prisma from "@/lib/prisma"

export const getLesson = async (idLesson: string) => {
  if (!idLesson) {
    throw new Error("Lesson ID is required")
  }

  const lesson = await prisma.lesson.findUnique({
    where: {
      id: idLesson,
    },
    include: {
      submissions: true,
      questions: {
        include: {
          answers: true,
        },
      },
      section: true,
    },
  })

  if (!lesson ) {
    throw new Error("Lesson not found")
  }

 const returnedLesson={
    ...lesson,
    videoURL:lesson.videoURL ?? '',
    image:lesson.image ?? ''
  }
  return returnedLesson
}