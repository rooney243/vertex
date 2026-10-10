import { z } from "zod";


export const sectionTitleSchema = z.object({
  title: z.string().trim().min(2, "Title is required at least 2 charechter"),
});

export const sectionDescriptionSchema = z.object({
  description: z.string().trim().min(2, "Description is required at least 2 charechter"),
});

export const lessonTitleSchema = z.object({
  title: z.string().trim().min(2, "Title is required at least 2 charechter"),
});

