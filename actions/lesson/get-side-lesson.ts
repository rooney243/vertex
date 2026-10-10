'use server'

import prisma from "@/lib/prisma";
import { getEnrollment } from "../enrollment/get-enrollment";

export const getSideLesson = async (sectionId: string) => {

  const asideLesson = await prisma.section.findFirst({
    where: {
      id: sectionId
    },
    include: {
      lessons: {
        select: {
          id: true,
          title: true,
          duration: true,
          order: true,
          type: true,
          accessAble: true
        },
        orderBy: {
          order: 'asc'
        }
      }
    }
  });


  if (!asideLesson) {
    throw new Error('no aside lesson')
  }


  // جلب تسجيل الطالب بالكورس
  const isEnrolled = await getEnrollment(
    asideLesson.courseId
  );


  // جلب كل Sections الكورس حتى نعرف الدرس السابق
  const courseSections = await prisma.section.findMany({
    where: {
      courseId: asideLesson.courseId
    },
    include: {
      lessons: {
        select: {
          id: true,
          order: true,
          accessAble: true
        },
        where: {
          status: 'PUBLISHED'
        }
      }
    },
    orderBy: {
      order: 'asc'
    }
  });


  // ترتيب كل الدروس على مستوى الكورس كله
  const orderedLessons = courseSections.flatMap(section =>
    [...section.lessons]
      .sort(
        (a, b) => (a.order ?? 0) - (b.order ?? 0)
      )
  );


  const lesson = asideLesson.lessons.map(currentLesson => {

    // موقع الدرس الحالي ضمن كل دروس الكورس
    const currentIndex = orderedLessons.findIndex(
      lesson => lesson.id === currentLesson.id
    );


    // أول درس بالكورس
    const isFirstLesson =
      currentIndex === 0;


    // الدرس السابق
    const previousLesson =
      currentIndex > 0
        ? orderedLessons[currentIndex - 1]
        : null;


    // هل الطالب مخلص الدرس السابق؟
    const previousLessonCompleted =
      previousLesson
        ? (
            isEnrolled?.StudentProgresses.some(
              progress =>
                progress.lessonId === previousLesson.id &&
                progress.isCompleted
            ) ?? false
          )
        : false;


    return {
      ...currentLesson,

      accessAble:
        currentLesson.accessAble ||
        isFirstLesson ||
        previousLessonCompleted
    };
  });


  

  const editSection = {

    courseId: asideLesson.courseId,

    id: asideLesson.id,

    title: asideLesson.title,

    description: asideLesson.description ?? '' ,

    content: lesson

  };


  return editSection;
}