// import { z } from "zod";

// export const courseTitleSchema = z.object( ()=>{
//   return({title: z.string().trim().min(2, "Title is required at least 2 charechter"),})
  
// });

// export const coursePriceSchema = z.object({
//   price: z
//     .number()
//     .min(2, "Price cannot be negative"),
// });

// export const courseDescriptionSchema = z.object({
//   description: z.string().min(2, "description is required at least 2 charechter"),
// });

// export const courseImageSchema = z.object({
//   image: z
//     .string()
//     .trim()
//     .min(1, "Image is required")
//     .url("Invalid image URL"),
// });

// export const courseChapterTitleSchema = z.object({
//   title: z.string().trim().min(2, "Title is required at least 2 charechter"),
// });

// export const publishCourseSchema = z.object({
//   title: z
//     .string()
//     .trim()
//     .min(2, "Title is required"),

//   description: z
//     .string()
//     .trim()
//     .min(6, "Description is required"),

//   image: z
//     .string()
//     .min(1, "Image is required"),

//   price: z
//     .number()
//     .positive("Price must be greater than 0"),
// });

import { z } from "zod"

type CourseRequiredFields = {
  description: boolean
  thumbnail: boolean
  category: boolean
  tags: boolean
  section: boolean
  lesson: boolean
  project: boolean
  quiz: boolean
}

export const createCourseSchema = (
  required: CourseRequiredFields
) => {
  return z.object({
    description: required.description
      ? z.string().trim().min(6, "Description is required")
      : z.string().optional(),

    image: required.thumbnail
      ? z.string().trim().min(1, "Thumbnail is required")
      : z.string().optional(),

    category: required.category
      ? z.string().min(1, "Category is required")
      : z.string().optional(),

    tags: required.tags
      ? z.array(z.string()).min(1, "At least one tag is required")
      : z.array(z.string()).optional(),

    section: required.section
      ? z.array(z.string()).min(1, "At least one section is required")
      : z.array(z.string()).optional(),

    lesson: required.lesson
      ? z.array(z.string()).min(1, "At least one lesson is required")
      : z.array(z.string()).optional(),

    project: required.project
      ? z.array(z.string()).min(1, "At least one project is required")
      : z.array(z.string()).optional(),

    quiz: required.quiz
      ? z.array(z.string()).min(1, "At least one quiz is required")
      : z.array(z.string()).optional(),
  })
}