import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z.string().trim().min(1).max(255).optional(),
  profilePicture: z.string().url("Invalid URL").optional().nullable(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().trim().min(1, "Current password is required"),
  newPassword: z.string().trim().min(4, "New password must be at least 4 characters"),
});
