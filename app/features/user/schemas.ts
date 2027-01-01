import z from "zod";

export const createUserSchema = z.object({
  id: z.uuid("User ID is invalid"),
  username: z
    .string("Username is invalid")
    .min(3, "Username must be at least 3 characters")
    .max(32, "Username must be at most 32 characters")
    .regex(
      /^[a-z0-9]+$/,
      "Username can only contain lowercase letters and numbers",
    ),
  email: z.email("Email is invalid"),
  password: z.string("Password is invalid"),
});

export type CreateUserSchema = z.infer<typeof createUserSchema>;

export const updateUserSchema = createUserSchema.omit({ id: true }).partial();

export type UpdateUserSchema = z.infer<typeof updateUserSchema>;
