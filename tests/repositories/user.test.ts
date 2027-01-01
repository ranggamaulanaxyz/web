import { createTestServer } from "@cloudflare/test-server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { generateUuid } from "~/lib/crypto";
import { findUserByLoginId, insertUser } from "~/repositories/user.server";

const server = createTestServer({
  workers: [{ projectDir: "./" }],
});

const worker = server.getWorker<typeof import("~/../cloudflare.config")>();

describe("User repository", () => {
  beforeAll(async () => {
    await server.listen();
    await worker.applyD1Migrations("DATABASE");
  });

  afterAll(async () => {
    await server.close();
  });

  describe("insertUser", () => {
    it("should insert a user", async () => {
      const env = await worker.getEnv();
      const values = {
        id: generateUuid(),
        username: "user",
        email: "inserted@example.com",
        passwordHash: "Hash",
      };

      const user = await insertUser(env.DATABASE, values);

      expect(user).toBeDefined();
      expect(user?.id).toBe(values.id);
      expect(user?.passwordHash).toBe(values.passwordHash);
      expect(user?.createdAt).toBeDefined();
      expect(user?.updatedAt).toBeDefined();
    });

    it("should throw error when email is conflict", async () => {
      const env = await worker.getEnv();
      const firstUser = await insertUser(env.DATABASE, {
        id: generateUuid(),
        username: "firstuser",
        email: "user@example.com",
        passwordHash: "Hash",
      });

      expect(firstUser).toBeDefined();

      await expect(
        insertUser(env.DATABASE, {
          id: generateUuid(),
          username: "seconduser",
          email: "user@example.com",
          passwordHash: "Hash",
        }),
      ).rejects.toThrow();
    });

    it("should throw error when username is conflict", async () => {
      const env = await worker.getEnv();
      const secondUser = await insertUser(env.DATABASE, {
        id: generateUuid(),
        username: "secondUser",
        email: "user2@example.com",
        passwordHash: "Hash",
      });

      expect(secondUser).toBeDefined();

      await expect(
        insertUser(env.DATABASE, {
          id: generateUuid(),
          username: "secondUser",
          email: "user3@example.com",
          passwordHash: "Hash",
        }),
      ).rejects.toThrow();
    });
  });

  describe("findUserByLoginId", () => {
    it("should find a user by username", async () => {
      const env = await worker.getEnv();
      const values = {
        id: generateUuid(),
        username: "login-user",
        email: "login@example.com",
        passwordHash: "Hash",
      };
      await insertUser(env.DATABASE, values);

      await expect(
        findUserByLoginId(env.DATABASE, values.username),
      ).resolves.toMatchObject(values);
      await expect(
        findUserByLoginId(env.DATABASE, values.email),
      ).resolves.toMatchObject(values);
    });

    it("should return null when the login ID does not exist", async () => {
      const env = await worker.getEnv();

      await expect(
        findUserByLoginId(env.DATABASE, "missing@example.com"),
      ).resolves.toBeNull();
    });
  });
});
