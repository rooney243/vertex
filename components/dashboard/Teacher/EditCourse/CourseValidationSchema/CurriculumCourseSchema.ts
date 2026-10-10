import { z } from "zod"
import type { CourseRequiredFields } from "./CourseRequiredFields"

export const curriculumCourseSchema = (
  required: CourseRequiredFields
) =>
  z.object({
    sections: z
      .array(
        z.object({
          id: z.string(),
          title: z.string(),
          lessons: z.array(
            z.object({
              id: z.string(),
              title: z.string(),
              type: z.enum(["lesson", "project"]),
            })
          ),
        })
      )
      .superRefine((sections, ctx) => {
        if (required.section && sections.length === 0) {
          ctx.addIssue({
            code: "custom",
            message: "At least one section is required",
            path: [],
          })
        }

        const lessons = sections.flatMap(
          (section) => section.lessons
        )

        if (
          required.lesson &&
          !lessons.some((item) => item.type === "lesson")
        ) {
          ctx.addIssue({
            code: "custom",
            message: "At least one lesson is required",
            path: [],
          })
        }

        if (
          required.project &&
          !lessons.some((item) => item.type === "project")
        ) {
          ctx.addIssue({
            code: "custom",
            message: "At least one project is required",
            path: [],
          })
        }
      }),
  })