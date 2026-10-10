'use server'
import prisma from "@/lib/prisma";

export const getCourseDashboard = async (idCourse:string,page:string,assignmentId:string|null,limit=5) => {

    
    const course = await prisma.course.findFirst({
        where: { id: idCourse },
        select: {
            id: true,
            price: true, // نحتاجها لحساب الأرباح
            _count: {
                select: { enrollments: true }
            },
            enrollments: {
                select: {
                    reviews: { select: { rate: true } },
                    // إذا كان سعر الكورس يختلف عند الشراء، يفضل جلب السعر من الـ enrollment نفسه
                }
            },
            sections: {
                select: {
                    id: true,
                    title: true,
                    order:true,
                    lessons: {
                        select: {
                            id: true,
                            title: true,
                            status:true,
                            type:true,
                            // هنا نضيف الـ attempts (مثلاً كعدد أو علاقة)
                            _count: { select: { StudentProgresses: true } }, 
                        },
                        orderBy: { order: 'asc' }
                    },
                    // Assignments: {
                    //     select: {
                    //         id: true,
                    //         title: true,
                    //         // يمكنك إضافة ترتيب هنا أيضاً
                    //     },
                    //     orderBy: { order: 'asc' }
                    // }
                },
                orderBy: { order: 'asc' }
            }
        }
    })

const submissions = await prisma.submission.findMany({
  where: {
    lesson: {
      section: {
        courseId: idCourse,
        
      },
      ...(assignmentId && { id: assignmentId }),
    },
  },

  include: {
    enrollment: {
      include: {
        user: true,
      },
    },

    lesson: {
      select: {
        title: true,
      },
    },
  },

  take:limit,
  skip:(Number(page) -1)*limit, 
  // الأحدث أولاً
  orderBy: {
    submissionDate: "desc",
  },
})

const SelectNotFilteredSubmissions = await prisma.submission.findMany({
  where: {
    lesson: {
      section: {
        courseId: idCourse,
        
      },
    },
  },

  include: {
    enrollment: {
      include: {
        user: true,
      },
    },

    lesson: {
      select: {
        title: true,
      },
    },
  },
distinct: ['enrollmentId', 'lessonId'],
  take:limit,
  skip:(Number(page) -1)*limit, 
  // الأحدث أولاً
  orderBy: {
    submissionDate: "desc",
  },
})

const totalSubmissions = await prisma.submission.count({
  where: {
    lesson: {
      section: {
        courseId: idCourse,
        
      },

    },
  },
})
const groupedSubmissions = Array.from(
  submissions.reduce(
    (map, submission) => {
      const key = `${submission.enrollmentId}-${submission.lessonId}`

      const existing = map.get(key)

      if (!existing) {
        // أول submission = الحالية
        map.set(key, {
          submission,
          previousSubmissions: [],
        })
      } else {
        // الباقي = submissions قديمة
        existing.previousSubmissions.push(submission)
      }

      return map
    },
    new Map<
      string,
      {
        submission: (typeof submissions)[number]
        previousSubmissions: (typeof submissions)[number][]
      }
    >()
  )
).map(([, data]) => ({
  ...data.submission,
  previousSubmissions: data.previousSubmissions,
}))





const enrollments = await prisma.enrollment.findMany({
  where: {
    courseId: idCourse,
  },
  select: {
    id: true,
  },
})

const payments = await prisma.payment.findMany({
  where: {
    enrollmentId: {
      in: enrollments.map((enrollment) => enrollment.id),
    },
    paymentStatus: "PAID",
  },
})


const trainerPayments=payments.map(pay=>{
    return((pay.paymentAmount*(100 - pay.platformFeeRate))/100 )
})

const totalTrainerEarnings =trainerPayments.reduce((total,amount)=>{
    
    return(
        total=total+amount
    )
},0)


    if (!course) return null;

    // 1. حساب متوسط التقييم
    const reviews = course.enrollments.flatMap(enrollment => enrollment.reviews);
    const totalReviews = reviews.length;
    const totalSum = reviews.reduce((acc, curr) => acc + curr.rate, 0);
    const averageRating = totalReviews > 0 ? (totalSum / totalReviews).toFixed(1) : "0.0";



    const updatedData = {
        id: course.id,
        stats: {
            enrollmentsCount: course._count.enrollments,
            averageRatings: Number(averageRating),
            totalEarnings: totalTrainerEarnings, // تم إضافة الأرباح
        },
        charts: course.sections.map(section => ({
          

            sectionId: section.id,
            title: section.title,
            StudentProgresses: section?.lessons.map(lesson => ({
                id: lesson.id,
                title: lesson.title,
                attempts: lesson._count.StudentProgresses // مثال على عدد المحاولات/التقدم
            })),
            order:section.order
        })),
        // 3. تحويل الـ Assignments لمصفوفة واحدة مسطحة
       subimissions:{
        page:Number(page),
        limit,
        totalPages:Math.ceil(Number(totalSubmissions) / Number(limit)),
        items:groupedSubmissions.map(submission=>({
            ...submission,
            title:submission.lesson.title,
            feedBack:submission.feedBack ?? '',
            grade:Number(submission.grade) ?? 0,
            previousSubmissions: submission.previousSubmissions.map((previous) => ({
                ...previous,
                feedBack: previous.feedBack ?? '',
                grade: Number(previous.grade ?? 0),
              })),
       }))},
       SelectNotFilteredSubmissions
        
    }




    return updatedData;
}