'use server'

import prisma from "@/lib/prisma";
import { getFilterTypeStatus } from "../get-filter-type-status";
import { getRequests } from "../../request/get-requests";
import { formatDistanceToNow } from "date-fns";

export const getPendingLessonRequestsPaginated = async (
  statusSmal: string,
  page: number,
  limit: number
) => {

  const wheree = await getFilterTypeStatus(
    "lesson",
    statusSmal
  );

  const requests = await getRequests(wheree);

  const lessonIds = requests.map(
    (req) => req.targetId
  );

  const paginatedRequests =
    requests.slice(
      (page - 1) * limit,
      page * limit
    );

  const paginatedLessonIds =
    paginatedRequests.map(
      (req) => req.targetId
    );

  const lessons = await prisma.lesson.findMany({
    where: {
      id: {
        in: paginatedLessonIds,
      },
    },
    include: {
      section: true,
      questions: true,
    },
  });

  const lessonRequests =
    await prisma.requests.findMany({
      where: {
        targetId: {
          in: paginatedLessonIds,
        },
        targetType: "lesson",
      },
      include: {
        RequestAttachments: true,
        user: {
          include: {
            instructor: true
          }
        },
      },
    });

  const items = paginatedRequests.map((req) => {

    const lesson = lessons.find(
      (lesson) => lesson.id === req.targetId
    );

    const lessonRequest =
      lessonRequests.find(
        (request) =>
          request.targetId === req.targetId
      );

    return {
      id: req.id,

      type: "lesson",

      title: lesson?.title,

      reqStatus: statusSmal,

      data: {
        id: lesson?.id,
        reqId: req.id,
        title: lesson?.title,
        accessAble: lesson?.accessAble,

        image: lesson?.image,
        description: lesson?.description,

        respond: {
          reason: lessonRequest?.reason,
          status: lessonRequest?.status,
        },

        type: "lesson",

        Attachments:
          lessonRequest?.RequestAttachments,

        createdAt:
          lessonRequest?.createdAt
            ? formatDistanceToNow(
                new Date(
                  lessonRequest.createdAt
                )
              )
            : lesson?.publishedAt,

        instructorId:
          lessonRequest?.user.instructor?.id
      },

      submittedBy:
        lessonRequest?.user?.name,

      status: lesson?.status,
    };
  });

  const total = lessonIds.length;

  return {
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};