'use server'

import prisma from "@/lib/prisma"

type UsersResult = {
  period: Date
  users: number
}

export const getUsers = async (period: string) => {
  try {
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December'
    ]

    if (period === 'year') {
      const users = await prisma.$queryRaw<UsersResult[]>`
        SELECT
          DATE_TRUNC('year', "createdAt") AS period,
          COUNT(*)::int AS users
        FROM "user"
        WHERE role IN ('user', 'teacher')
        GROUP BY DATE_TRUNC('year', "createdAt")
        ORDER BY period ASC
      `

      return users.map((user) => ({
        period: String(user.period.getFullYear()),
        users: user.users
      }))
    }

    if (period === 'month') {
      const users = await prisma.$queryRaw<UsersResult[]>`
        SELECT
          DATE_TRUNC('month', "createdAt") AS period,
          COUNT(*)::int AS users
        FROM "user"
        WHERE role IN ('user', 'teacher')
          AND "createdAt" >= DATE_TRUNC('year', CURRENT_DATE)
          AND "createdAt" < DATE_TRUNC('year', CURRENT_DATE) + INTERVAL '1 year'
        GROUP BY DATE_TRUNC('month', "createdAt")
        ORDER BY period ASC
      `

      return users.map((user) => ({
        period: months[user.period.getMonth()],
        users: user.users
      }))
    }

    return []
  } catch (error) {
    console.error("getUsers error:", error)
    throw new Error("Failed to fetch users")
  }
}