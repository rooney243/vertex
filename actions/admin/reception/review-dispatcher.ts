// src/app/_actions/review-dispatcher.ts
"use server"

import { reviewCourseSubmission } from "./course/review-course"
import { reviewLessonSubmission } from "./lesson/review-lesson"
import { handleUpgradeRequest } from "./upgrade/review-upgrade"
import { reviewAssignmentSubmission } from "./assignment/review-assignment"

const reviewHandlers = {
  course: reviewCourseSubmission,
  lesson: reviewLessonSubmission,
  upgrade : handleUpgradeRequest,
  assignments : reviewAssignmentSubmission,
  project:reviewAssignmentSubmission
} as const;



export async function submitReview(type: keyof typeof reviewHandlers,
     id: string,
      status: 'APPROVED' | 'REJECTED',
     instructorId:string,
      review?: string) {

    
  const handler = reviewHandlers[type];
  
  
  if (!handler) throw new Error("Invalid review type");
  



  // استدعاء التابع المناسب تلقائياً
  return await handler(id, status , instructorId , review );

  

}