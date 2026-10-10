'use server'

import prisma from "@/lib/prisma";

type PopularCategory = {
  id: string
  title: string
  totalCourses: bigint
}

export const getPopularCategories = async () => {
  try {
    const popularCategories = await prisma.$queryRaw<PopularCategory[]>`
      SELECT C."id", C."title", COUNT(CO."id") AS "totalCourses"
      FROM "Category" C
      JOIN "SubCategory" S ON C."id" = S."categoryId"
      JOIN "course" CO ON S."id" = CO."subCategoryId"
      GROUP BY C."id", C."title"
      ORDER BY COUNT(CO."id") DESC
      LIMIT 5;
    `

    return popularCategories.map((category) => ({
      id: category.id,
      title: category.title,
      totalCourses: Number(category.totalCourses),
    }))
  } catch (error) {
    console.error("getPopularCategories error:", error)
    throw new Error("Failed to fetch popular categories")
  }
}