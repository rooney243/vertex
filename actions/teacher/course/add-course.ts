'use server'

import { getInstructor } from "@/actions/admin/instructor/get-instructor";
import prisma from "@/lib/prisma";
import { addActivityLog } from "@/actions/activitylog/add-activitylog";

interface courseData {
  courseName: string;
  subtitle: string;
  subCategoryId: string;
  tags: string[];
}

export const addCourse = async (courseData: courseData) => {
  try {
    const instructor = await getInstructor();


    if (!instructor?.instructor?.id || !instructor?.user?.id) {
      throw new Error("Instructor not found");
    }

    const course = await prisma.course.create({
      data: {
        subtitle: courseData.subtitle,
        title: courseData.courseName,

        courses: {
          create: courseData.tags.map((tagId) => ({
            tag: {
              connect: {
                id: tagId,
              },
            },
          })),
        },

        instructor: {
          connect: {
            id: instructor.instructor.id,
          },
        },

        subCategory: {
          connect: {
            id: courseData.subCategoryId,
          },
        },
      },

      select: {
        id: true,
      },
    });

    await addActivityLog({
      adminId: instructor?.user?.id,
      itemId: course.id,
      action: "created",
      itemTitle: courseData.courseName,
      details: `created ${courseData.courseName} course`,
      itemType: "course",
    });

    return course.id;
  } catch (error) {
    console.error("addCourse error:", error);
    throw new Error("Failed to create course");
  }
};