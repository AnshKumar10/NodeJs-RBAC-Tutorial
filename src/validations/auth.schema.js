import { z } from "zod";

export const userRegistrationSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  role: z.enum(["user", "admin", "manager"]),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const userLoginSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
