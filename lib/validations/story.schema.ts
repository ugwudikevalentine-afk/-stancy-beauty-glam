import { z } from "zod"

export const storySchema = z.object({
  customer_name: z
    .string()
    .min(2, "Customer name must be at least 2 characters")
    .max(255, "Name too long"),

  review_text: z
    .string()
    .min(10, "Review must be at least 10 characters")
    .max(1000, "Review too long"),

  product_name: z
    .string()
    .max(255, "Product name too long")
    .nullable()
    .optional(),

  rating: z
    .number()
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5")
    .optional(),

  image_url: z
    .string()
    .nullable()
    .optional(),

  is_active: z.boolean().optional(),
  sort_order: z.number().optional(),
})

export type StoryFormData = {
  customer_name: string
  review_text: string
  product_name: string | null | undefined
  rating: number
  image_url: string | null | undefined
  is_active: boolean
  sort_order: number
}