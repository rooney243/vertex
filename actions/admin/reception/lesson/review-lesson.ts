'use server'

import { addNotification } from "@/actions/notification/add-notification";
import prisma from "@/lib/prisma";
import { LessonStatus } from "@prisma/client";

export const reviewLessonSubmission = async (
  id: string,
  status: string,
  instructorId:string,
  review?:string
) => {




  const request = await prisma.requests.findFirst({
    where: {
      id: id,
      status:'PENDING'
    }
  });

  // const 


  if (!request) {
    throw new Error("Request not found");
  }

  await prisma.requests.update({
    where: {
      id: request.id
    },
    data: {
      reason: review,
      reviewedAt: new Date(),
      status:status
    }
  });

const user=await prisma.instructor.findFirst({
  where:{
    id:instructorId
  },
  include:{
    user:true
  }
})
  if (!user) {
    throw new Error("user not found");
  }

  const lesson = await prisma.lesson.findUnique({
    where: {
      id:request?.targetId
    },
    select: {
      publishedAt: true
    }
  });

  if (!lesson) {
    throw new Error("Lesson not found");
  }

  const data: {
    status: LessonStatus;
    publishedAt?: Date;
  } = {
    status: status === 'REJECTED' ? 'DRAFT' : 'PUBLISHED',
  };

  if (status === 'APPROVED' && !lesson.publishedAt) {
    data.publishedAt = new Date();
  }

  const updatedLesson = await prisma.lesson.update({
    where: {
      id:request?.targetId
    },
    data,
  });

  await addNotification({
    title:
      status === "REJECTED"
        ? "Lesson Rejected"
        : "Lesson Approved",

    message:
      status === "REJECTED"
        ? "Your lesson submission was reviewed and rejected. Please check the feedback and make the required changes."
        : "Your lesson has been reviewed and approved. It is now live and available for students.",

    type:
      status === 'REJECTED'
        ? 'LESSON_REJECTED'
        : 'LESSON_APPROVED',

    link: `${updatedLesson.id}`,
    userId: user?.user?.id,
  });

  return updatedLesson;
};