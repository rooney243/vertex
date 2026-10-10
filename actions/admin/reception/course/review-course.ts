'use server'

import prisma from "@/lib/prisma";
import { addNotification } from "@/actions/notification/add-notification";
import { CourseStatus } from "@prisma/client";

export const reviewCourseSubmission = async (
  id:string,
  status:string,
  courseId:string,
  review?:string
) => {

  const updateRequest = await prisma.requests.update({
    where: {
      id: courseId
    },
    data: {
      reason: review ,
      status,
      reviewedAt: new Date(),
    }
  });

  const course = await prisma.course.findUnique({
    where: {
      id: updateRequest.targetId
    },
    select: {
      publishedAt: true
    }
  });

  if (!course) {
    throw new Error('Course not found');
  }

  const data:
        {
            status:CourseStatus
            ,publishedAt?:Date
        } = {
            status: status === 'REJECTED' ? CourseStatus.DRAFT
    : CourseStatus.PUBLISHED,
        };  

  if (status === 'APPROVED' && !course.publishedAt) {
    data.publishedAt = new Date();
  }

  const reviewedCourse = await prisma.course.update({
    where: {
      id: updateRequest.targetId
    },
    data,
    select: {
      id: true,
      instructor: {
        select: {
          userId: true
        }
      }
    }
  });

  await addNotification({
    title:
      status === "REJECTED"
        ? "Course Rejected"
        : "Course Approved",

    message:
      status === "REJECTED"
        ? "Your course submission was reviewed and rejected. Please check the feedback and make the required changes."
        : "Your course has been reviewed and approved. It is now live and available for students.",

    type:
      status === 'REJECTED'
        ? 'COURSE_REJECTED'
        : 'COURSE_APPROVED',

    link: `edit-course/${reviewedCourse.id}`,
    userId: reviewedCourse.instructor.userId,
  });

  return reviewedCourse;
};