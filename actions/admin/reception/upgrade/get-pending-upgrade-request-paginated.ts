'use server';

import prisma from "@/lib/prisma";
import { getFilterTypeStatus } from "../get-filter-type-status";
import { getRequests } from "../../request/get-requests";

export const getPendingUpgradeRequestsPaginated = async (
  statusSmal: string,
  page: number,
  limit: number
) => {

  const wheree = await getFilterTypeStatus(
    "upgrade",
    statusSmal
  );

  const requests = await getRequests(wheree);

  const total = requests.length;

  const paginatedRequests =
    requests.slice(
      (page - 1) * limit,
      page * limit
    );

  const items = await Promise.all(
    paginatedRequests.map(async (req) => {

      const instructor =
        await prisma.instructor.findUnique({
          where: {
            userId: req.userId,
          },
          include: {
            user: true,
          },
        });

      return {
        id: req.id,

        type: "upgrade",

        title: "Become Instructor",

        status: instructor?.approvalStatus,

        reqStatus: statusSmal,

        submittedBy:
          instructor?.user?.name,

        userImage:
          instructor?.user?.image,

        attachments:
          req?.RequestAttachments?.[0]?.fileURL,

        data: {
          id: req.id,

          type: "upgrade",

          bio: instructor?.bio,

          specialization:
            instructor?.specialization,

          cvFile: instructor?.cvFile,

          name: req?.user?.name,

          image: req?.user?.image,

          instructorId: req?.targetId,

          respond: {
            reason: req?.reason,
            status: req?.status,
          },
        },
      };
    })
  );

  return {
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};