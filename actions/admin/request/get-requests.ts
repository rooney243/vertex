import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export const getRequests = async (
  wheree: Prisma.RequestsWhereInput
) => {
  const request = await prisma.requests.findMany({
    where: wheree,

    include: {
      RequestAttachments: true,

      user: {
        select: {
          instructor: {
            select: {
              id: true,
            },
          },
          id: true,
          name: true,
          image: true,
        },
      },
    },
  });

  return request;
};