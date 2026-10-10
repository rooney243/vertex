import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "user",
        input: false,
      },
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const adminExists = await prisma.user.findFirst({
            where: { role: "admin" },
            select: { id: true },
          });

          return {
            data: {
              ...user,
              role: adminExists ? "user" : "admin",
            },
          };
        },
      },
    },
  },

  emailAndPassword: {
    enabled: true,
  },
});