'use server'

import { getEnrollment } from "@/actions/enrollment/get-enrollment";
import prisma from "@/lib/prisma"

export const getMyCourseById=async(courseId:string)=>{

if(!courseId)
{throw new Error('no course found')}
      const isEnrolled = await getEnrollment(courseId);
    
const myCourse=await prisma.course.findFirst({
    where:{
        id:courseId

    },
    include:{
        enrollments:true,
        DiscussQuess:true,
        sections:{
            include:{
                lessons:true
            }
        },
        instructor:{
            include:{
                user:true
            }
        }
    }
})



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



  const totalSections = myCourse?.sections?.length || 0;

  // حساب عدد الدروس الكلي
  const totalLessons = myCourse?.sections?.reduce((acc, section) => {
    return acc + (section?.lessons?.length || 0);
  }, 0);

  // حساب المدة الكلية بالثواني
  const totalSeconds = myCourse?.sections?.reduce((acc, section) => {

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

    id: myCourse?.id ?? '',
    image: myCourse?.image ?? '',
    enrollmentCount: myCourse?.enrollmentCount,
    subtitle: myCourse?.subtitle ?? '',
    description: myCourse?.description ?? '',
    price: myCourse?.price ?? 0,
    title: myCourse?.title ?? '',
    status: myCourse?.status,

    sections: (() => {

      // ترتيب الـ sections
      const sortedSections = [
        ...(myCourse?.sections ?? [])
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
                 type:lesson.type as "lesson" | "project" ,     
              accessAble:
                lesson.accessAble ||
                isFirstLesson ||
                previousLessonCompleted,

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

          id: section.id ?? '',

          title: section.title ?? '',

          lessons: combinedContent

        };

      });

    })(),

     reviews: reviews?.map(i=>({  
                name:i.enrollment.user.name,
                image:i.enrollment.user.image,
                rate:i.rate,
                comment:i.comment

        }))
        ,
        RatingStats: {
    totalReviews,
    averageRating:Number(averageRating),
    counts: reversedPercentages 
  },
contentStats: {
    sectionsCount: totalSections ?? 0,
    lessonsCount: totalLessons ?? 0,
    totalDuration: Number(formatTotalDuration(totalSeconds ?? 0)),
  },

      instructor: {

      id: myCourse?.instructor_id ?? '',

      specialization:
        myCourse?.instructor?.specialization ?? '',

      name:
        myCourse?.instructor?.user.name ?? '',

      image:
        myCourse?.instructor?.user.image ?? '',

    },

  }


return finalCourse

}