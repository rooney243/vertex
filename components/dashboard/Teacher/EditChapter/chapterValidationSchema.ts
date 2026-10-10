import { z } from "zod";

// هاد المخطط الكامل للفورم تبعك
export const formSchema = z.object({
title: z.string().trim().min(2, 'Please enter a title with at least 2 characters').max(50, 'Please keep the title under 50 characters'),
    price: z.number("السعر مطلوب ويجب أن يكون رقماً" ).positive("السعر يجب أن يكون أكبر من صفر"),
description: z
  .string()
  .trim()
  .min(6, 'Description must contain at least 6 characters')});


export const quizQuestionSchema = z
  .object({
    text: z
      .string()
      .trim()
      .min(5, "Question must be at least 5 characters long"),

    options: z
      .array(
        z.object({
          id: z.union([z.string(), z.number()]),
          text: z
            .string()
            .trim()
            .min(1, "Option cannot be empty"),
          isCorrect: z.boolean(),
        })
      )
      .min(2, "At least 2 options are required")
      .max(5, "Maximum 5 options are allowed"),
  })
  .refine(
    (data) => data.options.some((o) => o.isCorrect),
    {
      message: "Please select the correct answer",
      path: ["options"],
    }
  );

export const publishSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),

  description: z.string().trim().min(1, "Description is required"),

  // price: z
  //   .number({
  //     invalid_type_error: "Price must be a number",
  //   })
  //   .min(1, "Price is required"),

  videoURL: z.string().trim().min(1, "Video is required"),

  attachment: z.string().trim().min(1, "File is required"),

  questions: z
    .array(z.any())
    .min(1, "At least one question is required"),
});