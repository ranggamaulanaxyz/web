import z from "zod";

export const userSchema = z.object({
  id: z.string("User ID is invalid"),
  username: z
    .string("Username is invalid")
    .min(3, "Username must be at least 3 characters")
    .max(32, "Username must be at most 32 characters")
    .regex(
      /^[a-z0-9]+$/,
      "Username can only contain lowercase letters and numbers",
    ),
  createdAt: z.string("Create at is invalid").optional(),
  updatedAt: z.string("Updated at is invalid").optional(),
});

export type User = z.infer<typeof userSchema>;

export const userListSchema = z.array(userSchema);

export type Users = z.infer<typeof userListSchema>;
