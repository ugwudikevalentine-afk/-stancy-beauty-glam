import { z } from "zod"

export const productSchema = z.object({
  name: z
    .string()
    .min(2, "Product name must be at least 2 characters")
    .max(255, "Product name too long"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters"),

  price: z
    .number()
    .min(1, "Price must be greater than 0"),

  category: z.enum([
    "mens",
    "womens",
    "fragrance",
    "skincare",
    "diffuser",
    "gift-set",
    "accessories",
    "beauty",
  ]),

  collection_type: z
    .enum([
      "featured",
      "new-arrival",
      "trending",
      "staff-pick",
    ])
    .nullable()
    .optional(),

  availability: z.enum([
    "available",
    "sold-out",
    "coming-soon",
  ]),

  images: z
    .array(z.string())
    .min(1, "At least one image is required"),

  tags: z
    .array(z.string())
    .optional(),

  is_featured: z.boolean().optional(),
  is_active: z.boolean().optional(),
  sort_order: z.number().optional(),
})

export type ProductFormData = {
  name: string
  description: string
  price: number
  category: "mens" | "womens" | "fragrance" | "skincare" | "diffuser" | "gift-set" | "accessories" | "beauty"
  collection_type: "featured" | "new-arrival" | "trending" | "staff-pick" | null | undefined
  availability: "available" | "sold-out" | "coming-soon"
  images: string[]
  tags: string[]
  is_featured: boolean
  is_active: boolean
  sort_order: number
}