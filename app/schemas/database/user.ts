import z from "zod";

export const userSchema = z.object({
  id: z.uuid("User ID is invalid"),
  username: z.string("Username is invalid"),
  email: z.email("Email is invalid"),
  passwordHash: z.string("Password hash is invalid"),
  createdAt: z.number("Created at is invalid"),
  updatedAt: z.number("Updated at is invalid"),
});

export type User = z.infer<typeof userSchema>;

export const userListSchema = z.array(userSchema);

export type Users = z.infer<typeof userListSchema>;
