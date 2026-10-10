'use server'

import { addActivityLog } from "@/actions/activitylog/add-activitylog";
import { getSession } from "@/actions/session/get-session";
import prisma from "@/lib/prisma";

export const deleteSection = async (sectionId: string) => {
  try {
    const session = await getSession();

    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    const hasLesson = await prisma.lesson.count({
      where: {
        sectionId,
      },
    });

    if (hasLesson > 0) {
      return {
        success: false,
        message: "has content",
      };
    }

    const deletedSection = await prisma.section.delete({
      where: {
        id: sectionId,
      },
    });

    await addActivityLog({
      adminId: session.user.id,
      itemId: deletedSection.id,
      itemTitle: deletedSection.title,
      action: "deleted",
      details: "deleted section",
      itemType: 'section',
    });

    return {
      success: true,
    };

  } catch (error) {
    console.error("Delete section failed:", error);

    return {
      success: false,
      message: "Failed to delete section",
    };
  }
};