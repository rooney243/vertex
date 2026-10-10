'use server'

import prisma from "@/lib/prisma";
import { uploadFileLocally } from "@/lib/uploadFileLocally";
import { getEnrollment } from "../enrollment/get-enrollment";
import { getSession } from "../session/get-session";


interface addQuesType {
  idCourse: string;
  title: string;
  content: string;
  imageUrl?: File | null;
}

export const addDiscusQues = async (addQues: addQuesType) => {
  const { idCourse, ...datatoUpdate } = addQues;

  const session = await getSession();
  if (!session) return false;

  const enrollment = await getEnrollment(idCourse);

  const course = await prisma.course.findFirst({
    where: { id: idCourse },
    include: { instructor: true }
  });

  const isInstructor = session.user.id === course?.instructor.userId;
  const isStudent = !!enrollment;

  if (!isInstructor && !isStudent) {
    return false;
  }


  let imageURL=null
  if (addQues.imageUrl) {
    const uploadedPath = await uploadFileLocally(addQues.imageUrl, 'imageDiscussion');
    imageURL = uploadedPath;
  }

  const addedQues = await prisma.discussQues.create({
    data: {
      ...datatoUpdate,
    imageUrl:imageURL,
      user: {
        connect: { id: session.user.id }
      },

      course: {
        connect: { id: idCourse }
      }
    },
    select:{
        authorId:true,
        id:true
    }
  });

  const enrollments = await prisma.enrollment.findMany({
    where: { courseId: idCourse }
  });

  // notify instructor
  if (!isInstructor && course) {
    await prisma.notification.create({
      data: {
        title: "New Discussion Question",
        message: "A new question was posted in your course discussion.",
        type: "DISCUSSION_QUESTION",
        userId: course.instructor.userId,
        link: `/course/${idCourse}/discussion/${addedQues.id}`
      }
    });
  }

  // notify students
  if(session.user.id!=addedQues.authorId)
   {
     
  await prisma.notification.createMany({
    data: enrollments.map((e) => ({
      title: "New Discussion Question",
      message: "A new question was posted in the course discussion.",
      type: "DISCUSSION_QUESTION",
      userId: e.userId,
      link: `/course/${idCourse}/discussion/${addedQues.id}`
    }))
  });

   }
  return addedQues;
};