import { z } from "zod";

export const MAX_CART_ITEM_QUANTITY = 100;

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  password: z
    .string()
    .min(10, "Password must be at least 10 characters.")
    .max(128)
    .regex(/[a-z]/, "Password must include a lowercase letter.")
    .regex(/[A-Z]/, "Password must include an uppercase letter.")
    .regex(/[0-9]/, "Password must include a number."),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
});

export const addCartItemSchema = z
  .object({
    productSlug: z.string().trim().min(1).max(150).optional(),
    sku: z.string().trim().min(1).max(80).optional(),
    quantity: z.number().int().min(1).max(MAX_CART_ITEM_QUANTITY),
  })
  .refine((value) => Boolean(value.productSlug || value.sku), {
    message: "A product slug or SKU is required.",
  });

export const updateCartItemSchema = z.object({
  quantity: z.number().int().min(1).max(MAX_CART_ITEM_QUANTITY),
});

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  addressLine1: z.string().trim().min(3).max(160),
  addressLine2: z.string().trim().max(160).optional(),
  city: z.string().trim().min(2).max(100),
  region: z.string().trim().min(2).max(100),
  postalCode: z.string().trim().min(3).max(20),
  country: z.string().trim().length(2).default("US"),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(5000),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email().max(254),
  consent: z.boolean().refine((value) => value, {
    message: "Please consent to receive product updates by email.",
  }),
});

export const productAdminSchema = z.object({
  sku: z.string().trim().min(2).max(80),
  slug: z.string().trim().min(2).max(150).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().trim().min(2).max(180),
  description: z.string().trim().min(10).max(5000),
  brand: z.string().trim().min(1).max(100),
  priceCents: z.number().int().min(1).max(100_000_000),
  image: z.string().trim().startsWith("/").max(500),
  stock: z.number().int().min(0).max(1_000_000),
  categorySlug: z.string().trim().min(1).max(150),
  active: z.boolean().default(true),
});

export const orderStatusSchema = z.object({
  status: z.enum(["PROCESSING", "SHIPPED", "CANCELED"]),
});
