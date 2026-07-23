import { z } from "zod"

export const journalSchema = z.object({
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .max(255, "Title too long"),

  excerpt: z
    .string()
    .max(500, "Excerpt too long")
    .nullable()
    .optional(),

  content: z
    .string()
    .nullable()
    .optional(),

  category: z
    .enum([
      "styling",
      "scent-stories",
      "new-arrivals",
      "behind-brand",
      "seasonal",
      "gift-guide",
      "customer",
    ])
    .nullable()
    .optional(),

  cover_image: z
    .string()
    .nullable()
    .optional(),

  media_type: z
    .enum(["image", "video"])
    .optional(),

  video_url: z
    .string()
    .nullable()
    .optional(),

  is_published: z.boolean().optional(),
  is_featured: z.boolean().optional(),
  sort_order: z.number().optional(),
})

export type JournalFormData = {
  title: string
  excerpt: string | null | undefined
  content: string | null | undefined
  category: "styling" | "scent-stories" | "new-arrivals" | "behind-brand" | "seasonal" | "gift-guide" | "customer" | null | undefined
  cover_image: string | null | undefined
  media_type: "image" | "video" | undefined
  video_url: string | null | undefined
  is_published: boolean
  is_featured: boolean
  sort_order: number
}