'use server'

import prisma from "@/lib/prisma";

export const getCourse=async(courseId:string)=>{



const course=await prisma.course.findFirst({
    where:{
        id:courseId,
        
    }    ,include:{enrollments:{
        select:{
            reviews:{
                select:{
                    comment:true,
                    rate:true,
                    enrollment:{
                        select:{
                            user:{
                                select:{
                                    image:true,
                                    name:true,
                                }
                            }
                        }
                    }
                },
                take:3
            }
        }
    },
                sections:{
            include:{
               
                lessons:{
                    select:{
                        title:true,
                        accessAble:true,
                        duration:true,
                        id:true,
                        order:true,
                        type:true,
                        status:true

                    },
                    orderBy:{
                        order:'asc'
                    }
                },
                
                //  Assignments:{
                //     select:{
                //         id:true,
                //         fileURL:true,
                //         order:true,
                //         title:true,
                //         accessAble:true

                //     }
                //  }   
            },orderBy:{
                        order:'asc'
                    },
                    
        },
        instructor:{

            select:{
specialization:true,
                user:{
                    select:{
                        name:true,
                        image:true,

                    }
                }
            }
        },
        subCategory:{
            include:{
                category:true
            }
        },


    
    }    
})


const tags=await prisma.tag.findMany({
    where:{
        tags:{
            some:{
                courseId
            }
        }
    }
})

const allCategory=await prisma.category.findMany(
    {
        include:{
            subCategories:true
        }
    }
);

const allTag=await prisma.tag.findMany()


// استخراج البيانات التي لا نريدها في الشكل النهائي أو نريد تغييرها
//   const { instructor, ...restOfCourse } = course;
const reviews=course?.enrollments.flatMap(enrollment => enrollment.reviews)

if(!reviews)
    throw new Error(' no reviews found')




const totalReviews = reviews?.length;

// 2. حساب عدد التعليقات لكل تقييم (5, 4, 3, 2, 1)
const ratingsPercentages = [1, 2, 3, 4, 5].map((star) => {
  // 1. حساب كم شخص أعطى هذه النجمة
  const count = reviews?.filter(r => Math.round(r.rate) === star).length;
  
  // 2. حساب النسبة المئوية
  const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
  
  // نرجع النسبة مقربة لرقمين عشريين أو رقم صحيح حسب رغبتك
  return Math.round(percentage); 
});

// إذا أردت عكس الترتيب ليبدأ من 5 نجوم إلى نجمة واحدة (كما في أغلب المواقع)
const reversedPercentages = [...ratingsPercentages].reverse();
// 3. حساب المعدل الإجمالي (من 5)
const totalSum = reviews?.reduce((acc, curr) => acc + curr.rate, 0);
const averageRating = totalReviews > 0 ? (totalSum / totalReviews).toFixed(1) : "0.0";


const totalSections = course?.sections?.length || 0;

// 2. حساب عدد الدروس الكلي
const totalLessons = course?.sections?.reduce((acc, section) => {
  return acc + (section?.lessons?.length || 0);
}, 0);


if(!course?.sections)
    throw new Error('no sections found')


// 3. حساب المدة الكلية بالثواني
const totalSeconds:number = course?.sections?.reduce((acc, section) => {
  const sectionDuration = section?.lessons?.reduce((sum, lesson) => {
    return sum + (lesson.duration || 0);
  }, 0);
  return acc + sectionDuration;
}, 0);

// 4. تحويل المدة لشكل مقروء (مثلاً: 2h 15m)
const formatTotalDuration = (seconds:number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
};




const finalCourse = {
    id:course?.id,
    image:course?.image ?? '',
    subtitle:course?.subtitle ?? '',
    description:course?.description ?? '',
    price:String(course?.price) ?? '0',
    title:course?.title ?? '',
    status:course?.status ,
    sections:course?.sections
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) // ترتيب السكاشن أولاً
        .map(i => {
            // دمج الدروس والمشاريع في مصفوفة واحدة تحت مسمى "lessons"
            const combinedContent = [
                ...i.lessons.map(j => ({
                    ...j,
                    // تنسيق الوقت الذي برمجته أنت
                    duration: `${Math.floor(+j.duration! / 60)}:${(+j.duration! % 60 < 10) ? `0${(+j.duration! % 60)}` : (+j.duration! % 60)}`
                })),
                // ...i.Assignments.map(a => ({
                //     ...a,
                //     type: 'assignment'
                // }))
            ].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)); // الترتيب السحري حسب الـ order

            return {
                id: i.id,
                title: i.title,
                description:i.description ?? '',
                courseId,
                lessons: combinedContent // المحتوى الموحد والمرتب
            };
        }),
 instructor: {
        id:course?.instructor_id,
      specialization: course?.instructor.specialization,
      name: course?.instructor?.user.name,
      image: course?.instructor?.user.image,
    },
        reviews: reviews?.map(i=>({  
                name:i.enrollment.user.name,
                image:i.enrollment.user.image,
                rate:i.rate,
                comment:i.comment

        }))
        ,
        RatingStats: {
    totalReviews,
    averageRating,
    counts: reversedPercentages 
  },
contentStats: {
    sectionsCount: totalSections,
    lessonsCount: totalLessons,
    totalDuration: formatTotalDuration(totalSeconds),
  },
category:{
    id:course?.subCategory?.category.id ?? '',
    title:course?.subCategory?.category.title ?? '',
subCategory:{id:course?.subCategory?.id ?? '', title:course?.subCategory?.title ?? ''}
},

tags,
allCategory,
allTag
}



  return finalCourse




}
