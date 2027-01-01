import camelcaseKeys from "camelcase-keys";
import { userListSchema, userSchema, type User } from "~/schemas/database/user";

export async function insertUser(
  db: D1Database,
  values: Omit<User, "createdAt" | "updatedAt">,
) {
  const now = Date.now();
  const statement = db
    .prepare(
      `
      INSERT INTO users (
        id,
        username,
        email,
        password_hash,
        created_at,
        updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?)
      RETURNING *
    `,
    )
    .bind(
      values.id,
      values.username,
      values.email,
      values.passwordHash,
      now,
      now,
    );

  const result = await statement.first();

  return result ? userSchema.parse(camelcaseKeys(result)) : null;
}

export async function findUsers(
  db: D1Database,
  options: { perPage?: number; page?: number },
) {
  const perPage = options.perPage || 100;
  const page = options.page || 1;

  const limit = perPage;
  const offset = (page - 1) * perPage;

  const statement = db
    .prepare("SELECT * FROM users LIMIT ? OFFSET ?")
    .bind(limit, offset);
  const results = await statement.raw();

  const users = await userListSchema.parseAsync(results);

  return users;
}

export async function findUserByLoginId(
  db: D1Database,
  loginId: string,
): Promise<User | null> {
  const statement = db
    .prepare(
      `SELECT * FROM users WHERE username = ? OR email = ? LIMIT 1`,
    )
    .bind(loginId, loginId);

  const result = await statement.first();
  if (!result) {
    return null;
  }
  const camelCasedResult = camelcaseKeys(result);
  const user = await userSchema.parseAsync(camelCasedResult);
  return user;
}

export default {
  insertUser,
};
