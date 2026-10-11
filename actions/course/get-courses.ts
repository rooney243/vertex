'use server'

import prisma from "@/lib/prisma";

export const getCourses = async (
  param: string,
  tagss: string | string[] | undefined,
  sort: string | undefined
) => {




  // تحويل tagss دائماً إلى array
  const tagIds = Array.isArray(tagss)
    ? tagss
    : tagss
      ? [tagss]
      : [];




  const courses = await prisma.course.findMany({
    where: {
      ...(param
        ? {
            title: {
              contains: param,
              mode: "insensitive",
            },
          }
        : {}),

      ...(tagIds.length > 0
        ? {
            courses: {
              some: {
                tagId: {
                  in: tagIds,
                },
              },
            },
          }
        : {}),
    },

    orderBy:
      sort === "HighestRated"
        ? { averageRating: "desc" }
        : sort === "MostEnrolled"
          ? { enrollmentCount: "desc" }
          : sort === "Newest"
            ? { publishedAt: "desc" }
            : {},

    include: {
      enrollments: {
        select: {
          reviews: {
            select: {
              rate: true,
            },
          },
        },
      },

      sections: {
        select: {
          lessons: {
            select: {
              duration: true,
            },
          },
        },
      },

      instructor: {
        select: {
          id: true,
          user: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  });


  // جلب الـ tags المرتبطة بالكورسات المطابقة للبحث
  const tags = await prisma.tag.findMany({
    where: {
      tags: {
        some: {
          course: {
            ...(param
              ? {
                  title: {
                    contains: param,
                    mode: "insensitive",
                  },
                }
              : {}),
          },
        },
      },
    },
  });

  // تجهيز بيانات كل كورس
  const coursesWithRatings = courses.map((course) => {

    // -------------------------
    // Ratings
    // -------------------------

    const ratings = course.enrollments.flatMap((enrollment) =>
      enrollment.reviews.map((review) => review.rate)
    );

    const totalReviews = ratings.length;

    const totalRating = ratings.reduce(
      (acc, rate) => acc + rate,
      0
    );

    const averageRating =
      totalReviews > 0
        ? (totalRating / totalReviews).toFixed(1)
        : "0.0";


    // -------------------------
    // Lessons
    // -------------------------

    const totalLessons = course.sections.reduce(
      (total, section) => {
        return total + section.lessons.length;
      },
      0
    );


    // -------------------------
    // Duration
    // -------------------------

    const totalDuration = course.sections.reduce(
      (total, section) => {
        const sectionDuration = section.lessons.reduce(
          (lessonTotal, lesson) => {
            return lessonTotal + (lesson.duration || 0);
          },
          0
        );

        return total + sectionDuration;
      },
      0
    );

    // إذا duration بالدقائق
    const totalHours = (totalDuration / 60).toFixed(1);



    return {
      id: course.id,
      image: course.image ?? '',
      title: course.title,
      subTitle: course.subtitle,
        averageRating:Number(averageRating),
      totalReviews,

      price: String(course.price ?? 0), 

      instructorName: course.instructor.user.name,
      instructorId: course.instructor.id,

      totalLessons,
      totalHours:+totalHours,
    };
  });

  return {
    courses: coursesWithRatings,
    tags,
  };
};