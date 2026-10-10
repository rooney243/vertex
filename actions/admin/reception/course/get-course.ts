'use server'

import prisma from "@/lib/prisma"

export const getCourse=async(idCourse:string)=>{


const course=await prisma.course.findFirst({
where:{
    id:idCourse
},
include:{
    sections:{
        include:{
            lessons:{
                include:{
                    questions:true,

                }
            }
        },

    },
instructor:{
    include:{
        user:true
    }
}
}
})


const totalSections = course?.sections?.length || 0;

// 2. حساب عدد الدروس الكلي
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


return {
    id:course?.id,
    title:course?.title ?? '',
    subtitle:course?.subtitle ?? '',
    price:course?.price ?? 0,
    description:course?.description ?? '',
    image:course?.image ?? '',
    instructor:{
        id:course?.instructor_id ?? '',
        name:course?.instructor?.user?.name ?? '',
        image:course?.instructor?.user?.image ?? '',
        specialization:course?.instructor?.specialization ?? ''
    },
    contentStats: {
    sectionsCount: Number(totalSections ?? 0),
    lessonsCount: Number(totalLessons ?? 0),
    totalDuration: Number(formatTotalDuration(totalSeconds ?? 0)),
  },
    sections:course?.sections.map(section=>({
        id:section?.id,
        title:section?.title,
        description:section?.description,
        lessons:section?.lessons?.map(lesson=>({
            id:lesson?.id,
            title:lesson?.title,
            accessAble:lesson?.accessAble ?? false,
            image:lesson?.image ?? '',
            order:lesson?.order,
            duration:String(lesson?.duration ?? 0 ),
            type:lesson?.type as "lesson" | "project"
        }))
    })) ?? []
}

}