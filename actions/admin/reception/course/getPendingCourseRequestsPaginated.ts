'use server'

import prisma from "@/lib/prisma";
import { getFilterTypeStatus } from "../get-filter-type-status";
import { getRequests } from "../../request/get-requests";

export const getPendingCourseRequestsPaginated = async (
  statusSmal: string,
  page: number,
  limit: number
) => {

  const wheree = await getFilterTypeStatus(
    "course",
    statusSmal
  );

  const requests = await getRequests(wheree);

  const courseIds = requests.map(
    (req) => req.targetId
  );

  const paginatedRequests =
    requests.slice(
      (page - 1) * limit,
      page * limit
    );

  const paginatedCourseIds = paginatedRequests.map(
    (req) => req.targetId
  );

  const courses = await prisma.course.findMany({
    where: {
      id: {
        in: paginatedCourseIds,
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

  const items = paginatedRequests.map((req) => {

    const course = courses.find(
      (course) => course.id === req.targetId
    );

    return {
      id: req.id,

      type: "course",

      title: "add course",

      status: course?.status,

      reqStatus: statusSmal,

      submittedBy:
        course?.instructor?.user?.name,

      userImage:
        course?.instructor?.user?.image,

      attachments:
        req?.RequestAttachments,

      data: {
        id: req.id,

        type: "course",

        description:
          course?.description,

        subtitle:
          course?.subtitle,

        specialization:
          course?.instructor?.specialization,

        title:
          course?.title,

        image:
          course?.image,

        instructorId:
          course?.instructor_id,

        price:
          course?.price,

        respond: {
          reason: req?.reason,

          status: req?.status,
        },
      },
    };
  });

  return {
    items,

    page,

    limit,

    total: courseIds.length,

    totalPages:
      Math.ceil(courseIds.length / limit),
  };
};