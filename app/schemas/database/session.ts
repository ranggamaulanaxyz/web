import z from "zod";

export const sessionSchema = z.object({
  id: z.string("Session ID is invalid"),
  userId: z.string("User ID is invalid").optional().nullable(),
  userAgent: z.string("User agent is invalid").optional().nullable(),
  ipAddress: z.string("IP Address is invalid").optional().nullable(),
  expiresAt: z.number("Expires at is invalid").optional().nullable(),
  revokedAt: z.number("Revoked at is invalid").optional().nullable(),
  createdAt: z.number("Created at is invalid"),
});

export type Session = z.infer<typeof sessionSchema>;

export const sessionListSchema = z.array(sessionSchema);

export type Sessions = z.infer<typeof sessionListSchema>;
