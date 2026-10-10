// 'use server'
// import prisma from "@/lib/prisma"

// export const getTeacher = async (status: string) => {

//   const where: any = {
//     approvalStatus: "APPROVED",
//   };

//   if (status?.toLowerCase() !== "all") {
//     where.accountStatus = status?.toUpperCase();
//   }

//   const teachers = await prisma.instructor.findMany({
//     where,
//     include: {
//       user: true,
//     },
//   });

//   return teachers.map((t) => ({
//     id: t.id,
//     name: t.user.name,
//     email: t.user.email,
//     specialization: t.specialization,
//     accountStatus: t.accountStatus,
//   }));
// };

'use server'

import prisma from "@/lib/prisma"

export const getTeacher = async (
  status: string,
  page?: number,
  limit?: number
) => {
  const where: any = {
    approvalStatus: "APPROVED",
  }

  if (status?.toLowerCase() !== "all") {
    where.accountStatus = status?.toUpperCase()
  }

  const teachers = await prisma.instructor.findMany({
    where,

    include: {
      user: true,
    },

    ...(page && limit
      ? {
          skip: (page - 1) * limit,
          take: limit,
        }
      : {}),
  })

  return teachers.map((t) => ({
    id: t.id,
    name: t.user.name,
    email: t.user.email,
    specialization: t.specialization,
    accountStatus: t.accountStatus,
    bio:t.bio,
    cvFile:t.cvFile,
    image:t.user.image ?? '',
    
  }))
}