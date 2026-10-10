'use server'

import { getSession } from "@/actions/session/get-session"
import prisma from "@/lib/prisma"
import { format, subDays, subMonths } from "date-fns"

export const getChartLearning = async (
  range: 'week' | 'month' | 'year' 
) => {


    
    const session=await getSession()

const now = new Date()

let startDate: Date

switch (range) {
  case 'week':
    startDate = subDays(now, 6)
    break

  case 'month':
    startDate = subDays(now, 29)
    break

  case 'year':
    startDate = subMonths(now, 11)
    break
}

const data = await prisma.studentProgress.findMany({
  where: {
    enrollment: {
      userId: session?.user?.id,
    },
    isCompleted: true,
    updatedAt: {
      gte: startDate,
      lte: now,
    },
  },
  select: {
    lessonId: true,
    updatedAt: true,
  },
  orderBy: {
    updatedAt: 'asc',
  },
})

const result = data.reduce((acc: {period:string
      completedLessons: number}[], item) => {
  let period: string

  if (range === 'week') {
    period = format(item.updatedAt, 'EEE')
  } else if (range === 'month') {
    period = format(item.updatedAt, 'dd')
  } else {
    period = format(item.updatedAt, 'MMM')
  }

  const existing = acc.find((item) => item.period === period)

  if (existing) {
    existing.completedLessons += 1
  } else {
    acc.push({
      period,
      completedLessons: 1,
    })
  }

  return acc
}, [])


return result

}