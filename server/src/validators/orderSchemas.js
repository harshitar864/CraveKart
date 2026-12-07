import { z } from "zod";

const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, "Invalid product id.");

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2).max(80),
  customerPhone: z.string().trim().regex(/^\+?[0-9\s()-]{8,20}$/, "Enter a valid phone number."),
  deliveryAddress: z.object({
    line1: z.string().trim().min(3).max(200),
    line2: z.string().trim().max(200).default(""),
    city: z.string().trim().min(2).max(80),
    state: z.string().trim().min(2).max(80),
    postalCode: z.string().trim().min(4).max(12).regex(/^[a-zA-Z0-9 -]+$/),
  }).strict(),
  items: z.array(z.object({
    productId: objectIdSchema,
    quantity: z.number().int().min(1).max(99),
  }).strict()).min(1).max(30),
  paymentMethod: z.enum(["cash_on_delivery", "manual"]),
}).strict();
