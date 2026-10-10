'use server'

import { addActivityLog } from "@/actions/activitylog/add-activitylog";
import { addRequest } from "@/actions/request/add-request";
import { getSession } from "@/actions/session/get-session";
import { addNotification } from "@/actions/notification/add-notification";
import prisma from "@/lib/prisma";
import { uploadFileLocally } from "@/lib/uploadFileLocally";
import { LessonStatus } from "@prisma/client"

interface LessonDataType {
  id: string;
  status?:LessonStatus;
  title?: string;
  type?: 'project' | 'lesson';
  attachment?: File;
  description?: string;
  accessAble?: boolean;
  image?: File;
  duration?: number;
  videoURL?: File;
}

export const updateLesson = async (lessonData: LessonDataType) => {
  const session = await getSession();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const {
    id,
    status,
    videoURL,
    image,
    attachment,
    ...dataLesson
  } = lessonData;

  if (!id) {
    throw new Error("Lesson ID is required");
  }

  // -----------------------------
  // Status handling
  // -----------------------------

  if (
    (status === "DRAFT" || status === "EDITING") &&
    dataLesson.type
  ) {
    await addRequest(dataLesson.type, id);

    await prisma.lesson.update({
      where: { id },
      data: {
        status: "PENDING",
      },
    });
  }

  else if (status === "PENDING") {
    await prisma.requests.deleteMany({
      where: {
        targetId: id,
        status: {
          in: ["PENDING", "DRAFT"],
        },
      },
    });

    await prisma.lesson.update({
      where: { id },
      data: {
        status: "DRAFT",
      },
    });
  }

  else if (status === "PUBLISHED") {
    await prisma.lesson.update({
      where: { id },
      data: {
        status: "EDITING",
      },
    });
  }

  // -----------------------------
  // File uploads
  // -----------------------------

  const updateData: typeof dataLesson & {
    videoURL?: string;
    image?: string;
    attachment?: string;
  } = {
    ...dataLesson,
  };

  if (videoURL) {
    updateData.videoURL = await uploadFileLocally(
      videoURL,
      "videoLesson"
    );
  }

  if (image) {
    updateData.image = await uploadFileLocally(
      image,
      "imageLesson"
    );
  }

  if (attachment) {
    updateData.attachment = await uploadFileLocally(
      attachment,
      "attachmentLesson"
    );
  }

  // -----------------------------
  // First lesson must be accessible
  // -----------------------------

  const currentLesson = await prisma.lesson.findUnique({
    where: { id },
    select: {
      order: true,
      section: {
        select: {
          order: true,
        },
      },
    },
  });

  let accessAble = updateData.accessAble;

  // Your ordering starts from 0
  if (
    currentLesson?.order === 0 &&
    currentLesson.section?.order === 0
  ) {
    accessAble = true;
  }

  updateData.accessAble = accessAble;

  // -----------------------------
  // Update lesson
  // -----------------------------

  const updatedLesson = await prisma.lesson.update({
    where: { id },
    data: updateData,
    include: {
      section: {
        include: {
          course: true,
        },
      },
    },
  });

  // -----------------------------
  // Notify admin
  // -----------------------------

  const admin = await prisma.user.findFirst({
    where: {
      role: "admin",
    },
  });

  if (admin && (status === "DRAFT" || status === "EDITING")) {
    const isNewLesson = !updatedLesson.publishedAt;

    await addNotification({
      userId: admin.id,

      title: isNewLesson
        ? "New Lesson Submitted"
        : "Lesson Update Submitted",

      message: isNewLesson
        ? "A teacher submitted a new lesson for review."
        : "A teacher submitted updates to an existing lesson for review.",

      link: "/reception?status=pending&type=lessons",

      type: isNewLesson
        ? "LESSON_SUBMITTED"
        : "LESSON_UPDATED",
    });
  }

  // -----------------------------
  // Activity log
  // -----------------------------

  await addActivityLog({
    adminId: session.user.id,
    itemId: updatedLesson.id,
    itemTitle: updatedLesson.title,
    action: "updated",
    details: `updated ${updatedLesson.title} lesson`,
    itemType: "lesson",
  });

  return updatedLesson;
};