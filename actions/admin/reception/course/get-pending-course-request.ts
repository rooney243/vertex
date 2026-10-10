'use server'

import prisma from "@/lib/prisma";
import { getFilterTypeStatus } from "../get-filter-type-status";
import { getRequests } from "../../request/get-requests";

export const getPendingCourseRequest = async (
  statusSmal: string
) => {
  const wheree = await getFilterTypeStatus(
    "course",
    statusSmal
  );

  const requests = await getRequests(wheree);

  const courseIds = requests.map(
    (req) => req.targetId
  );

  const courses = await prisma.course.findMany({
    where: {
      id: {
        in: courseIds,
      },
    },
    include: {
      instructor: {
        include: {
          user: true,
        },
      },
    },
  });

  const items = requests.map((req) => {
    const course = courses.find(
      (course) => course.id === req.targetId
    );

    return {
      id: req.id,
      type: "course",
      title: "add course",
      status: course?.status,
      reqStatus: statusSmal,
      submittedBy: course?.instructor?.user?.name,
      userImage: course?.instructor?.user?.image,
      attachments: req?.RequestAttachments,

      data: {
        id: req.id,
        type: "course",
        description: course?.description,
        subtitle: course?.subtitle,
        specialization: course?.instructor?.specialization,
        title: course?.title,
        image: course?.image,
        instructorId: course?.instructor_id,
        price: course?.price,

        respond: {
          reason: req?.reason,
          status: req?.status,
        },
      },
    };
  });

  return items;
};