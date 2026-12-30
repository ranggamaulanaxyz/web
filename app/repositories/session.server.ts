import camelcasedKeys from "camelcase-keys";
import { sessionSchema, type Session } from "~/schemas/database/session";

export async function createSession(
  db: D1Database,
  values: Session,
): Promise<Session> {
  const statement = db
    .prepare(
      `
      INSERT INTO sessions (
        id,
        user_id,
        user_agent,
        ip_address,
        expires_at,
        revoked_at,
        created_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
        RETURNING *
    `,
    )
    .bind(
      values.id,
      values.userId ?? null,
      values.userAgent ?? null,
      values.ipAddress ?? null,
      values.expiresAt ?? null,
      values.revokedAt ?? null,
      values.createdAt,
    );

  const result = await statement.first();
  if (!result) {
    throw new Error("Failed to create the session");
  }

  const camelCasedResult = camelcasedKeys(result);

  return sessionSchema.parse(camelCasedResult);
}

export async function findSessionById(
  db: D1Database,
  id: string,
): Promise<Session | null> {
  const result = await db
    .prepare("SELECT * FROM sessions WHERE id = ?")
    .bind(id)
    .first();

  if (!result) {
    return null;
  }

  return sessionSchema.parse(camelcasedKeys(result));
}

export async function updateSessionById(
  db: D1Database,
  id: string,
  values: Omit<Session, "id" | "createdAt">,
): Promise<Session> {
  const result = await db
    .prepare(
      `
      UPDATE sessions
      SET
        user_id = ?,
        user_agent = ?,
        ip_address = ?,
        expires_at = ?,
        revoked_at = ?
      WHERE id = ?
      RETURNING *
    `,
    )
    .bind(
      values.userId ?? null,
      values.userAgent ?? null,
      values.ipAddress ?? null,
      values.expiresAt ?? null,
      values.revokedAt ?? null,
      id,
    )
    .first();

  if (!result) {
    throw new Error(`Failed to update session "${id}"`);
  }

  return sessionSchema.parse(camelcasedKeys(result));
}

export async function deleteSessionById(
  db: D1Database,
  id: string,
): Promise<void> {
  const result = await db
    .prepare("DELETE FROM sessions WHERE id = ?")
    .bind(id)
    .run();

  if (!result.success) {
    throw new Error(
      `Failed to delete session "${id}"${result.error ? `: ${result.error}` : ""}`,
    );
  }
}
