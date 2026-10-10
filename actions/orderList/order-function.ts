'use server'

import prisma from "@/lib/prisma";

export const orderFunction = async (payload:{
        id: string,
        lessons?: {
  id: string;
  title: string;
}[];
      }[],courseId:string) => {
  try {
    if (!Array.isArray(payload)) {
      throw new Error("Invalid payload");
    }

    // const courseId = payload[0]?.courseId;

    if (!courseId) {
      throw new Error("Missing courseId");
    }

    await prisma.$transaction(async (tx) => {

      // 🔥 1. جلب الأقسام للتأكد من وجودها
      const sections = await tx.section.findMany({
        where: { courseId },
        select: { id: true },
      });

      const OFFSET = 1000000;

      // 🔥 2. إعطاء ترتيب مؤقت آمن (NO CONFLICT)
      for (let i = 0; i < sections.length; i++) {
        await tx.section.update({
          where: { id: sections[i].id },
          data: {
            order: OFFSET + i,
          },
        });
      }


      // 🔥 3. الترتيب النهائي حسب payload
      for (let sIndex = 0; sIndex < payload.length; sIndex++) {
        const section = payload[sIndex];


        await tx.section.update({
          where: { id: section.id },
          data: {
            order: sIndex,
          },
        });

        // 🔥 4. تحديث الدروس
        const lessons = section?.lessons ?? [];

        for (let lIndex = 0; lIndex < lessons.length; lIndex++) {
          const lesson = lessons[lIndex];

          await tx.lesson.update({
            where: { id: lesson?.id },
            data: {
              order: lIndex,
              sectionId: section.id,
            },
          });
        }
      }

    });

    return { success: true };
  } catch (error) {
    console.error("Order update failed:", error);

    return {
      success: false,
      message: "Failed to save order",
    };
  }
};
