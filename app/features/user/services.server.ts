import { generateUuid } from "~/lib/crypto";
import { createUserSchema, type CreateUserSchema } from "./schemas";
import userRepository from "~/repositories/user.server";
import { parse } from "path";
import camelcaseKeys from "camelcase-keys";
import { userSchema, type User } from "~/schemas/database/user";

export async function createUser(
  db: D1Database,
  values: CreateUserSchema,
): Promise<User> {
  const parsedValues = createUserSchema.parse(values);

  const password = parsedValues.password;

  const result = userRepository.insertUser(db, {
    id: generateUuid(),
    username: parsedValues.username,
    email: parsedValues.email,
    passwordHash: password,
  });

  const user = userSchema.parse(camelcaseKeys(result));

  return user;
}
