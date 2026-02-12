import { z } from "zod";

export const campingSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters long"),
  price: z.number().min(0, "Price must be a positive number"),
  description: z
    .string()
    .max(1000, "Description must be at most 1000 characters long"),
  category: z.string().min(1, "Category is required"),
  lat: z.number(),
  lng: z.number(),
  image: z.any(),
});