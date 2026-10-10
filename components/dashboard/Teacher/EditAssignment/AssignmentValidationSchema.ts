import { z } from "zod";


export const assignmentTitleSchema = z.object({
  title: z.string().trim().min(2, "Title is required at least 2 charechter"),
});