import prisma from "@/lib/prisma"
import { Prisma } from "@prisma/client"


type TopCourse = {
  id: string
  title: string
  totalenrollments: bigint
  reviewcounts: bigint
  avaragerating: number | null
  totalpayments: number | null
}


export const getTopCoursesTable = async (
  page: number,
  limit: number,
  sort: string,
  search: string
) => {
  try {
    const orderBy =
      sort === "enroll"
        ? Prisma.raw("TOTALENROLLMENTS")
        : sort === "revenue"
          ? Prisma.raw("TOTALPAYMENTS")
          : Prisma.raw("AVERAGERATING")

    const totalCourses = await prisma.course.count({
      where: search
        ? {
            title: {
              contains: search,
              mode: "insensitive",
            },
          }
        : undefined,
    })

    const totalPages = Math.ceil(totalCourses / limit)

    const courses = await prisma.$queryRaw<TopCourse[]>`
      SELECT
          C.id,
          C.title,

          COALESCE(E.TOTALENROLLMENTS, 0) AS TOTALENROLLMENTS,
          COALESCE(R.REVIEWCOUNTS, 0) AS REVIEWCOUNTS,
          COALESCE(R.AVERAGERATING, 0) AS AVERAGERATING,
          COALESCE(P.TOTALPAYMENTS, 0) AS TOTALPAYMENTS

      FROM COURSE C

      LEFT JOIN (
          SELECT
              "courseId",
              COUNT(*) AS TOTALENROLLMENTS
          FROM ENROLLMENT
          GROUP BY "courseId"
      ) E ON C.id = E."courseId"

      LEFT JOIN (
          SELECT
              E."courseId",
              COUNT(R.id) AS REVIEWCOUNTS,
              AVG(R."rate") AS AVERAGERATING
          FROM ENROLLMENT E
          JOIN REVIEW R ON E.id = R."enrollmentId"
          GROUP BY E."courseId"
      ) R ON C.id = R."courseId"

      LEFT JOIN (
          SELECT
              E."courseId",
              SUM(P."paymentAmount") AS TOTALPAYMENTS
          FROM ENROLLMENT E
          JOIN PAYMENT P ON E.id = P."enrollmentId"
          GROUP BY E."courseId"
      ) P ON C.id = P."courseId"

      WHERE ${
        search
          ? Prisma.sql`C.title ILIKE ${`%${search}%`}`
          : Prisma.sql`TRUE`
      }

      ORDER BY ${orderBy} DESC

      LIMIT ${limit}
      OFFSET ${(page - 1) * limit}
    `

    const formattedCourses = courses.map((course:TopCourse) => ({
      id: course.id,
      title: course.title,
      ReviewCounts: Number(course.reviewcounts),
      TotalPayments: Number(course.totalpayments ?? 0),
      avarageRating: Number(course.avaragerating ?? 0),
      totalEnrollment: Number(course.totalenrollments),
    }))

    return {
      total: totalCourses,
      page,
      limit,
      totalPages,
      courses: formattedCourses,
    }
  } catch (error) {
    console.error("getTopCoursesTable error:", error)
    throw new Error("Failed to fetch top courses")
  }
}