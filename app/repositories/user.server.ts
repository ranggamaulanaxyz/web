import { db } from "~/infrastructures/cloudflare.server";
import { userListSchema } from "~/schemas/database/user";

export async function findUsers(options: { perPage?: number; page?: number }) {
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
