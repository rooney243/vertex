'use server'

import prisma from "@/lib/prisma";
import { addNotification } from "../notification/add-notification";
import { getSession } from "../session/get-session";
import { getEnrollment } from "../enrollment/get-enrollment";

interface addAnsType{
   idDiscuss:string
     comment:string
     parentId ?:string 
}
export const addDiscusQuesAns = async (addAns: addAnsType) => {

  
  const { idDiscuss, comment, parentId } = addAns;

  const session = await getSession();
  if (!session) return;

  const question = await prisma.discussQues.findUnique({
    where: { id: idDiscuss },
    include: {
      course: {
        include: {
          instructor: true
        }
      },
      user: true
    }
  });

  if (!question) return;

  const instructorId = question.course.instructor.userId;
  const questionOwnerId = question.user.id;
  const courseId = question.courseId;

  const commentAuthorId = session.user.id;

const isInstructor = commentAuthorId === instructorId;
const isOwner = commentAuthorId === questionOwnerId;
const isEnrolled = !!(await getEnrollment(courseId));

if (!isInstructor && !isEnrolled) return;


const addComment = await prisma.discussAns.create({
  data: {
    comment,
    user: {
      connect: { id: commentAuthorId }
    },
    DiscussQuess: {
      connect: { id: idDiscuss }
    },
    ...(parentId && {
      parent: { connect: { id: parentId } }
    })
  }
});

if (isInstructor) {
  await addNotification({
    title: "Instructor Reply ",
    message: "The instructor replied to your question.",
    type: "DISCUSSION_REPLY",
    userId: questionOwnerId,
    link: `/course/${courseId}/discussion/${idDiscuss}`
  });

  return addComment;
}

if (isOwner) {
  await addNotification({
    title: "New Reply ",
    message: "The owner replied to the discussion.",
    type: "DISCUSSION_REPLY",
    userId: instructorId,
    link: `/course/${courseId}/discussion/${idDiscuss}`
  });

  return addComment;
}

await addNotification({
  title: "New Student Reply ",
  message: "A student replied to a discussion.",
  type: "DISCUSSION_REPLY",
  userId: instructorId,
  link: `/course/${courseId}/discussion/${idDiscuss}`
});

await addNotification({
  title: "Someone replied to your question ",
  message: "Another student replied to your question.",
  type: "DISCUSSION_REPLY",
  userId: questionOwnerId,
  link: `/course/${courseId}/discussion/${idDiscuss}`
});

return addComment;
};