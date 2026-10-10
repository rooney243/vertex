'use server'

import prisma from '@/lib/prisma'

export const getPopularCourses = async () => {
  try {
    const popularCourses = await prisma.$queryRaw<
      {
        id: string
        title: string
        totalEnrollmentCount: number
      }[]
    >`
      SELECT
        c.id,
        c.title,
        COUNT(e.id)::int AS "totalEnrollmentCount"
      FROM "course" c
      LEFT JOIN "enrollment" e
        ON c.id = e."courseId"
      GROUP BY c.id, c.title
      ORDER BY "totalEnrollmentCount" DESC
      LIMIT 5
    `

    return popularCourses
  } catch (error) {
    console.error("getPopularCourses error:", error)
    throw new Error("Failed to fetch popular courses")
  }
}