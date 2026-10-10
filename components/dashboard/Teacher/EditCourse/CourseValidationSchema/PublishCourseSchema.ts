import { z } from "zod"

type CoursePricing = {
  allowFreeCourses: boolean
  allowPaidCourses: boolean
  minPrice: string
  maxPrice: string
}

export const publishCourseSchema = (
  coursePricing: CoursePricing
) =>
  z.object({
    price: z
      .number()
      .nonnegative("Price cannot be negative")
      .superRefine((price, ctx) => {
        const minPrice = Number(coursePricing.minPrice)
        const maxPrice = Number(coursePricing.maxPrice)

        if (price === 0 && !coursePricing.allowFreeCourses) {
          ctx.addIssue({
            code: "custom",
            message: "Free courses are not allowed",
          })
        }

        if (price > 0 && !coursePricing.allowPaidCourses) {
          ctx.addIssue({
            code: "custom",
            message: "Paid courses are not allowed",
          })
        }

        if (
          price > 0 &&
          coursePricing.minPrice &&
          price < minPrice
        ) {
          ctx.addIssue({
            code: "custom",
            message: `Price must be at least ${minPrice}`,
          })
        }

        if (
          price > 0 &&
          coursePricing.maxPrice &&
          price > maxPrice
        ) {
          ctx.addIssue({
            code: "custom",
            message: `Price must not exceed ${maxPrice}`,
          })
        }
      }),

    status: z.enum(["DRAFT", "PUBLISHED","PENDING", "EDITING"]),
  })