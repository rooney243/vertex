import { z } from "zod"
import type { CourseRequiredFields } from "./CourseRequiredFields"

export const basicCourseSchema = (
  required: CourseRequiredFields
) =>
  z.object({
    title: z.string().trim().min(2, "Title is required"),

    subtitle: z.string().optional(),

   
    subCategoryId: z.string().optional(),

    tags: required.tag
      ? z.array(z.string()).min(1, "At least one tag is required")
      : z.array(z.string()).optional(),
  })