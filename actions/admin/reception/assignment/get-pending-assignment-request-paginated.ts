'use server'

import prisma from "@/lib/prisma";
import { getFilterTypeStatus } from "../get-filter-type-status";
import { getRequests } from "../../request/get-requests";
import { formatDistanceToNow } from "date-fns";

export const getPendingAssignmentRequestPaginated = async (
  statusSmal: string,
  page: number,
  limit: number
) => {

  const wheree = await getFilterTypeStatus(
    "project",
    statusSmal
  );

  const requests = await getRequests(wheree);

  const assignmentIds = requests.map(
    (req) => req.targetId
  );

  const paginatedRequests =
    requests.slice(
      (page - 1) * limit,
      page * limit
    );

  const paginatedAssignmentIds =
    paginatedRequests.map(
      (req) => req.targetId
    );

  const assignments = await prisma.lesson.findMany({
    where: {
      id: {
        in: paginatedAssignmentIds,
      },
      type: "project",
    },
  });

  const assignmentRequests =
    await prisma.requests.findMany({
      where: {
        targetId: {
          in: paginatedAssignmentIds,
        },
        targetType: "project",
      },

      include: {
        RequestAttachments: true,
        user: true,
      },
    });

  const items = paginatedRequests.map((req) => {

    const assignment = assignments.find(
      (lesson) => lesson.id === req.targetId
    );

    const assignmentRequest =
      assignmentRequests.find(
        (request) =>
          request.targetId === req.targetId
      );

    return {
      id: req.id,

      type: "assignments",

      title: assignment?.title,

      reqStatus: statusSmal,

      data: {
        id: req.id,

        title: assignment?.title,

        image: assignment?.image,

        respond: {
          reason: assignmentRequest?.reason,
          status: assignmentRequest?.status,
        },

        type: "assignments",

        Attachments:
          assignmentRequest?.RequestAttachments[0],

        createdAt:
          assignmentRequest?.createdAt
            ? formatDistanceToNow(
                new Date(
                  assignmentRequest.createdAt
                )
              )
            : "",

        instructorId:
          assignmentRequest?.user?.name,
      },

      submittedBy:
        assignmentRequest?.user?.name,

      status: assignment?.status,
    };
  });

  return {
    items,

    page,

    limit,

    total: assignmentIds.length,

    totalPages:
      Math.ceil(
        assignmentIds.length / limit
      ),
  };
};