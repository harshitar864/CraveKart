import { z } from "zod";

const emailSchema = z.string().trim().email().max(254).transform((email) => email.toLowerCase());
const passwordByteLimit = (password) => Buffer.byteLength(password, "utf8") <= 72;
const passwordSchema = z.string()
  .min(12, "Password must be at least 12 characters.")
  .max(128)
  .refine(passwordByteLimit, "Password must not exceed 72 UTF-8 bytes.");

export const customerSignupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: emailSchema,
  phone: z.string().trim().regex(/^\+?[0-9\s()-]{8,20}$/, "Enter a valid phone number."),
  password: passwordSchema,
}).strict();

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128).refine(passwordByteLimit, "Password must not exceed 72 UTF-8 bytes."),
}).strict();
