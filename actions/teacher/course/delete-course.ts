'use server'

import { addActivityLog } from "@/actions/activitylog/add-activitylog"
import { getCourse } from "@/actions/course/get-course"
import prisma from "@/lib/prisma"
import { hideCourse } from "./hide-course"

export const deleteCourse = async (courseId: string) => {
  try {
    const isDraftCourse = await getCourse(courseId)

    if (!isDraftCourse) {
      throw new Error("Course not found")
    }

    const enrollmentsOnCourse = await prisma.enrollment.count({
      where: {
        courseId,
      },
    })

    const instructor = await prisma.instructor.findFirst({
      where: {
        id: isDraftCourse.instructor?.id,
      },
      include: {
        user: true,
      },
    })

    if(!instructor)
    {
      throw new Error('no instructor found')
    }

    let course = null

    if (
      isDraftCourse.status === "DRAFT" ||
      isDraftCourse.status === "PENDING" ||
      enrollmentsOnCourse === 0
    ) {
      course = await prisma.course.delete({
        where: {
          id: courseId,
        },
      })
    } else {
      course = await hideCourse(courseId)
    }

    await addActivityLog({
      adminId: instructor?.userId,
      itemId: courseId,
      itemTitle: course?.title,
      action: "deleted",
      details: `deleted ${course?.title} course`,
      itemType: "course",
    })

    return true
  } catch (error) {
    console.error("deleteCourse error:", error)
    throw new Error("Failed to delete course")
  }
}