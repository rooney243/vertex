'use server'

import { addActivityLog } from "@/actions/activitylog/add-activitylog";
import { addNotification } from "@/actions/notification/add-notification";
import { addRequest } from "@/actions/request/add-request";
import prisma from "@/lib/prisma";
import { uploadFileLocally } from "@/lib/uploadFileLocally";
import { CourseStatus } from "@prisma/client";


interface courseDataType{
  id:string
  image?:File | string
  tags?:string[]
  price?:string | number
  description?:string
  title?:string
  status?:CourseStatus
  subtitle?: string
  subCategoryId?: string
  enrollmentCount?:number
}
export const editCourse = async (courseData:courseDataType) => {

console.log(courseData);

  const {
    id,
    tags,
    ...dataToUpdate
  } = courseData;

  try {
    if (courseData.image && courseData.image instanceof File) {
      const uploadedPath = await uploadFileLocally(
        courseData.image,
        'imageCourse'
      );

      dataToUpdate.image = uploadedPath;
    }

    if (courseData.price !== undefined && courseData.price !== "") {
      dataToUpdate.price = Number(courseData.price);
    }

    if (courseData.status === 'PENDING') {
      await addRequest('course', id);

      const admin = await prisma.user.findFirst({
        where: {
          role: 'admin',
        },
      });

      const course = await prisma.course.findUnique({
        where: {
          id,
        },
        select: {
          publishedAt: true,
        },
      });

      if (admin && course) {
        const isNewCourse = !course.publishedAt;

        await addNotification({
          userId: admin.id,
          title: isNewCourse
            ? 'New Course Submitted'
            : 'Course Update Submitted',

          message: isNewCourse
            ? 'A teacher submitted a new course for review.'
            : 'A teacher submitted updates to an existing course for review.',

          link: '/reception?status=pending&type=courses',

          type: isNewCourse
            ? 'COURSE_REVIEW'
            : 'COURSE_UPDATED',
        });
      }

    } else if (courseData.status === 'DRAFT' ) {

      const course = await prisma.course.findUnique({
        where: {
          id,
        },
        select: {
          publishedAt: true,
          instructor_id: true,
        },
      });

      const request = await prisma.requests.findFirst({
        where: {
          targetId: id,
          targetType: 'course',
          user: {
            instructor: {
              id: course?.instructor_id,
            },
          },
          status: 'PENDING',
        },
        select: {
          id: true,
        },
      });

      if (request) {
        await prisma.requests.update({
          where: {
            id: request.id,
          },
          data: {
            status: 'CANCELLED',
          },
        });
      }
    }


    const cleanedData = Object.fromEntries(
      Object.entries(dataToUpdate).filter(
        ([_, value]) =>
          value !== "" &&
          value !== null &&
          value !== undefined
      )
    );

    const course = await prisma.course.update({
      where: {
        id,
      },

      data: {
        ...cleanedData,

        ...(tags
          ? {
              courses: {
                deleteMany: {},

                create: tags?.map((tagId: string) => ({
                  tag: {
                    connect: {
                      id: tagId,
                    },
                  },
                })),
              },
            }
          : {}),
      },

      select: {
        title: true,
        instructor: true,
      },
    });

    await addActivityLog({
      adminId: course.instructor.userId,
      itemId: id,
      itemTitle: course.title,
      action: 'updated',
      details: `updated ${course.title} course`,
      itemType: 'course',
    });

    return course;

  } catch (error) {
    console.error('Error in editCourse:', error);
    throw error;
  }
};