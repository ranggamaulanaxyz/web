import z from "zod";

export const sessionSchema = z.object({
  id: z.string("Session ID is invalid"),
  userId: z.string("User ID is invalid").optional(),
  userAgent: z.string("User agent is invalid").optional(),
  expiresAt: z.string("Expires at is invalid"),
});

export type Session = z.infer<typeof sessionSchema>;
