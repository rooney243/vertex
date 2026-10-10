import { z } from "zod"
import type { CourseRequiredFields } from "./CourseRequiredFields"

export const advancedCourseSchema = (
  required: CourseRequiredFields
) =>
  z.object({
    description: required.description
      ? z.string().trim().min(6, "Description is required")
      : z.string().optional(),

image: required.image
  ? z.union([
      z.string().trim().min(1, "Image is required"),
      z.instanceof(File, { message: "Image is required" }),
    ])
  : z.union([z.string(), z.instanceof(File)]).optional(),

  }) 