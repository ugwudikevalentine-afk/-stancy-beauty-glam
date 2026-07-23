import type { Product, GiftOccasion } from "@/types"

const PRIMARY_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_PRIMARY

export function buildWhatsAppURL(
  message: string,
  number: string = PRIMARY_NUMBER || ""
): string {
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${number}?text=${encodedMessage}`
}

export function getProductWhatsAppURL(product: Product): string {
  const message = `Hi STANCY! I'm interested in ${product.name} priced at ₦${product.price}. Is it available?`
  return buildWhatsAppURL(message)
}

export function getGiftWhatsAppURL(occasion: GiftOccasion): string {
  const messages: Record<GiftOccasion, string> = {
    him: "Hi STANCY! I'm looking for a gift for him. Can you help me?",
    her: "Hi STANCY! I'm looking for a gift for her. Can you help me?",
    birthday: "Hi STANCY! I need a birthday gift. Can you recommend something?",
    anniversary: "Hi STANCY! I'm looking for an anniversary gift. Please help!",
    wedding: "Hi STANCY! I need a wedding gift. What do you suggest?",
    "just-because": "Hi STANCY! I want to surprise someone with a special gift. Help me choose!",
  }
  return buildWhatsAppURL(messages[occasion])
}

export function getSpecialRequestURL(): string {
  const message =
    "Hi STANCY! I'm looking for something specific. I'll send you a photo or description. Can you help source it?"
  return buildWhatsAppURL(message)
}

export function getEditWhatsAppURL(title: string): string {
  const message = `Hi STANCY! I love the ${title}. I'd like to order from this collection.`
  return buildWhatsAppURL(message)
}

export function getRecommendWhatsAppURL(title: string): string {
  const message = `Hi STANCY! I'm interested in the ${title} combination. Can you tell me more?`
  return buildWhatsAppURL(message)
}

export function getGeneralWhatsAppURL(): string {
  const message =
    "Hi STANCY! I just visited your website and I'd love to learn more."
  return buildWhatsAppURL(message)
}