
import { getPendingAssignmentRequest } from "../assignment/get-pending-assignment-request";
import { getPendingCourseRequest } from "../course/get-pending-course-request";
import { getPendingLessonRequests } from "../lesson/get-pending-lesson-request";
import { getPendingUpgradeRequests } from "../upgrade/get-pending-upgrade-request";


export const getPendingAllRequest = async (
  status: string,
  page: number,
  limit: number
) => {
  try {
    const [
      courses,
      lessons,
      assignments,
      upgrades,
    ] = await Promise.all([
      getPendingCourseRequest(status),
      getPendingLessonRequests(status),
      getPendingAssignmentRequest(status),
      getPendingUpgradeRequests(status),
    ])

    const allItems = [
      ...courses,
      ...lessons,
      ...assignments,
      ...upgrades,
    ]

    const total = allItems.length
    const totalPages = Math.ceil(total / limit)

    const start = (page - 1) * limit

    const items = allItems.slice(
      start,
      start + limit
    )

    return {
      page,
      limit,
      total,
      totalPages,
      items,
    }
  } catch (error) {
    console.error("getPendingAllRequest error:", error)
    throw new Error("Failed to fetch pending requests")
  }
}