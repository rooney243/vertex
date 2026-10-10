'use server'

import prisma from "@/lib/prisma"

export const getRevenue = async (period: string) => {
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
      const revenue = await prisma.$queryRaw<
        {
          period: Date
          revenue: number
        }[]
      >`
        SELECT
          DATE_TRUNC('year', "paymentDate") AS period,
          SUM("paymentAmount") AS revenue
        FROM "payment"
        WHERE "paymentStatus" = 'PAID'
        GROUP BY DATE_TRUNC('year', "paymentDate")
        ORDER BY period ASC
      `

      return revenue.map((item) => ({
        period: String(item.period.getFullYear()),
        revenue: Number(item.revenue)
      }))
    }

    if (period === 'month') {
      const revenue = await prisma.$queryRaw<
        {
          period: Date
          revenue: number
        }[]
      >`
        SELECT
          DATE_TRUNC('month', "paymentDate") AS period,
          SUM("paymentAmount") AS revenue
        FROM "payment"
        WHERE "paymentStatus" = 'PAID'
          AND "paymentDate" >= DATE_TRUNC('year', CURRENT_DATE)
          AND "paymentDate" < DATE_TRUNC('year', CURRENT_DATE) + INTERVAL '1 year'
        GROUP BY DATE_TRUNC('month', "paymentDate")
        ORDER BY period ASC
      `

      return revenue.map((item) => ({
        period: months[item.period.getMonth()],
        revenue: Number(item.revenue)
      }))
    }

    return []
  } catch (error) {
    console.error("getRevenue error:", error)
    throw new Error("Failed to fetch revenue")
  }
}