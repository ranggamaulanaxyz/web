import { createSessionStorage } from "react-router";
import { generateUuid } from "~/lib/crypto";
import {
  createSession,
  deleteSessionById,
  findSessionById,
  updateSessionById,
} from "~/repositories/session.server";
import { db } from "./cloudflare.server";
import { env } from "cloudflare:workers";

export function createUserSessionStorage() {
  return createSessionStorage({
    cookie: {
      name: "session",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      secrets: [env.SESSION_SECRET],
    },
    async createData(data, expires) {
      const session = await createSession(db, {
        id: generateUuid(),
        userId: data.userId,
        createdAt: Date.now(),
        expiresAt: expires?.getTime(),
        ipAddress: data.ipAddress,
        userAgent: data.userAgent,
      });

      return session.id;
    },
    async readData(id) {
      const session = await findSessionById(db, id);
      return session || null;
    },
    async updateData(id, data, expires) {
      await updateSessionById(db, id, {
        userId: data.userId,
        expiresAt: expires?.getTime(),
        ipAddress: data.ipAddress,
        userAgent: data.userAgent,
      });
    },
    async deleteData(id) {
      await deleteSessionById(db, id);
    },
  });
}
