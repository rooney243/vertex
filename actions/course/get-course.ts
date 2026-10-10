'use server'

import prisma from "@/lib/prisma";
import { getEnrollment } from "../enrollment/get-enrollment";

export const getCourse = async (courseId: string) => {

  const isEnrolled = await getEnrollment(courseId);

  const course = await prisma.course.findFirst({
    where: {
      id: courseId,
      status: isEnrolled
        ? {
            in: ['PUBLISHED', 'ARCHIVED'],
          }
        : 'PUBLISHED',
    },
    include: {
      sections: {
        include: {
          lessons: {
            where: {
              status: 'PUBLISHED'
            }
          }
        }
      },
      instructor: {
        include: {
          user: true
        }
      },
    }
  });

  const reviews = await prisma.review.findMany({
    where: {
      enrollment: {
        courseId
      }
    },
    include: {
      enrollment: {
        include: {
          user: true
        }
      }
    }
  });

  const totalReviews = reviews?.length;

  // حساب عدد التعليقات لكل تقييم (5, 4, 3, 2, 1)
  const ratingsPercentages = [1, 2, 3, 4, 5].map((star) => {

    const count = reviews?.filter(
      r => Math.round(r.rate) === star
    ).length;

    const percentage =
      totalReviews > 0
        ? (count / totalReviews) * 100
        : 0;

    return Math.round(percentage);
  });

  // عكس الترتيب ليبدأ من 5 نجوم
  const reversedPercentages = [...ratingsPercentages].reverse();

  // حساب المعدل الإجمالي
  const totalSum = reviews?.reduce(
    (acc, curr) => acc + curr.rate,
    0
  );

  const averageRating =
    totalReviews > 0
      ? (totalSum / totalReviews).toFixed(1)
      : "0.0";


  const totalSections = course?.sections?.length || 0;

  // حساب عدد الدروس الكلي
  const totalLessons = course?.sections?.reduce((acc, section) => {
    return acc + (section?.lessons?.length || 0);
  }, 0);

  // حساب المدة الكلية بالثواني
  const totalSeconds = course?.sections?.reduce((acc, section) => {

    const sectionDuration = section?.lessons?.reduce(
      (sum, lesson) => {
        return sum + (lesson.duration || 0);
      },
      0
    );

    return acc + sectionDuration;

  }, 0);

  // تحويل المدة لشكل مقروء
  const formatTotalDuration = (seconds:number) => {

    const h = Math.floor(seconds / 3600);

    const m = Math.floor(
      (seconds % 3600) / 60
    );

    if (h > 0) {
      return `${h}h ${m}m`;
    }

    return `${m}m`;
  };


  const finalCourse = {

    id: course?.id ?? '',
    image: course?.image ?? '',
    enrollmentCount: course?.enrollmentCount,
    subtitle: course?.subtitle ?? '',
    description: course?.description ?? '',
    price: course?.price ?? 0,
    title: course?.title ?? '',
    status: course?.status,

    sections: (() => {

      // ترتيب الـ sections
      const sortedSections = [
        ...(course?.sections ?? [])
      ].sort(
        (a, b) => (a.order ?? 0) - (b.order ?? 0)
      );


      // ترتيب كل الدروس على مستوى الكورس كله
      const orderedLessons = sortedSections.flatMap(
        (section) =>
          [...section.lessons]
            .sort(
              (a, b) => (a.order ?? 0) - (b.order ?? 0)
            )
            .map((lesson) => ({
              lesson,
              sectionId: section.id
            }))
      );


      return sortedSections.map((section) => {

        const combinedContent = [
          ...section.lessons
        ]
          .sort(
            (a, b) => (a.order ?? 0) - (b.order ?? 0)
          )
          .map((lesson) => {

            // موقع الدرس الحالي ضمن كل دروس الكورس
            const currentIndex = orderedLessons.findIndex(
              (item) => item.lesson.id === lesson.id
            );


            // أول درس بالكورس
            const isFirstLesson =
              currentIndex === 0;


            // الدرس السابق
            const previousLesson =
              currentIndex > 0
                ? orderedLessons[currentIndex - 1].lesson
                : null;


            // هل الطالب مخلص الدرس السابق؟
            const previousLessonCompleted =
              previousLesson
                ? (
                    isEnrolled?.StudentProgresses.some(
                      (progress) =>
                        progress.lessonId === previousLesson.id &&
                        progress.isCompleted
                    ) ?? false
                  )
                : false;


            return {

              ...lesson,

              accessAble:
                lesson.accessAble ||
                isFirstLesson ||
                previousLessonCompleted,
              type:lesson?.type as "project" | "lesson",
              // تنسيق الوقت
              duration: `${Math.floor(
                +lesson.duration! / 60
              )}:${(
                +lesson.duration! % 60 < 10
              )
                ? `0${+lesson.duration! % 60}`
                : +lesson.duration! % 60
              }`
            };
          });


        return {

          id: section.id,

          title: section.title,

          lessons: combinedContent

        };

      });

    })(),


    instructor: {

      id: course?.instructor_id ?? '',

      specialization:
        course?.instructor?.specialization ?? '',

      name:
        course?.instructor?.user.name ?? '',

      image:
        course?.instructor?.user.image ?? '',

    },


    reviews: reviews?.map(i => ({

      name:
        i.enrollment.user.name,

      image:
        i.enrollment.user.image,

      rate:
        i.rate,

      comment:
        i.comment

    })),


    RatingStats: {

      totalReviews,

      averageRating: Number(averageRating),

      counts:
        reversedPercentages

    },


    contentStats: {

      sectionsCount:
        totalSections,

      lessonsCount:
        totalLessons ?? 0,

      totalDuration:  Number(formatTotalDuration(totalSeconds ?? 0)),

    }

  };


//  await prisma.section.findMany({

//     where: {
//       courseId
//     }

//   });


  // return {course:finalCourse,section}

  return finalCourse;

}