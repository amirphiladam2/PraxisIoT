import { z } from "zod";

// 1. Shared logic: We can reuse the email and password rules
const emailSchema = z.string().email("Please enter a valid email");
const passwordSchema = z.string().min(8, "Password must be at least 8 characters");

// 2. Login Schema
export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

// 3. Signup Schema (Extending the basics)
export const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Types for TypeScript support
export type LoginFormData = z.infer<typeof loginSchema>;
export type SignupFormData = z.infer<typeof signupSchema>;