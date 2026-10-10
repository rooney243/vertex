// app/api/me/route.ts

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json(null);
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    }
  });

  return NextResponse.json(user);
}