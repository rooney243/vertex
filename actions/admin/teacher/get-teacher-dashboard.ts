'use server'

import { getTeacher } from "./get-teacher"
import { getTeachersCount } from "./get-teacher-count"

export const getTeacherDashboard = async (
  status: string,
  limit: number,
  page?: number,
) => {
  const [teachers, count] = await Promise.all([
    getTeacher(status, page, limit),
    getTeachersCount(status),
  ])

  return {
    teachers,
    count,
    page,
    totalPages:  Math.ceil(count / (limit )) ,
  }
}