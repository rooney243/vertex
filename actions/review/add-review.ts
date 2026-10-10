'use server'

import prisma from "@/lib/prisma"
import { getEnrollment } from "../enrollment/get-enrollment"


interface ReviewDataType{
  idCourse:string
  review:{
    comment:string
    rate:number
  }
}
export const addReview = async (ReviewData:ReviewDataType) => {
  const {
    idCourse,
    review
  } = ReviewData

  const enrollment = await getEnrollment(idCourse)

  if (!enrollment) {
    throw new Error("Enrollment not found")
  }

  const existingReview = await prisma.review.findUnique({
    where: {
      enrollmentId: enrollment.id
    }
  })

if (existingReview) {
  return {
    success: false,
    message: "You have already reviewed this course"
  }
}

  const addReview = await prisma.review.create({
    data: {
      enrollmentId: enrollment.id,
      ...review
      
    }
  })
return {
  success: true,
  data: addReview
}
}