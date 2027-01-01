import { verifyPassword } from "~/lib/password/pbkdf2";
import { findUserByLoginId } from "~/repositories/user.server";

export async function authWithPassword(
  db: D1Database,
  credentials: { loginId: string; password: string },
) {
  const user = await findUserByLoginId(db, credentials.loginId);

  if (!user) return null;

  const valid = await verifyPassword(credentials.password, user.passwordHash);

  if (!valid) return null;

  return user;
}
