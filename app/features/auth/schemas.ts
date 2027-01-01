import z from "zod";

export const signinFormSchema = z.object({
  loginId: z.string("Login ID is invalid").min(3),
  password: z.string("Password is invalid"),
});
