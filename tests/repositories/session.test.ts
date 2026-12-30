import { createTestServer } from "@cloudflare/test-server";
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";
import { generateUuid } from "~/lib/crypto";
import {
  createSession,
  deleteSessionById,
  findSessionById,
  updateSessionById,
} from "~/repositories/session.server";

const server = createTestServer({
  workers: [{ projectDir: "./" }],
});

const worker = server.getWorker<typeof import("../../cloudflare.config")>();

describe("Session repository", () => {
  beforeAll(async () => {
    await server.listen();
  });

  beforeEach(async () => {
    await worker.applyD1Migrations("DATABASE");
  });

  afterEach(async () => {
    await server.reset();
  });

  afterAll(async () => {
    await server.close();
  });

  it("should insert a session", async () => {
    const env = await worker.getEnv();
    const values = {
      id: generateUuid(),
      userAgent: "User agent",
      ipAddress: "127.0.0.1",
      expiresAt: Date.now(),
      createdAt: Date.now(),
    };
    const session = await createSession(env.DATABASE, values);
    expect(session).toBeDefined();
    expect(session.id).toBe(values.id);
    expect(session.userAgent).toBe(values.userAgent);
    expect(session.ipAddress).toBe(values.ipAddress);
    expect(session.expiresAt).toBe(values.expiresAt);
  });

  it("should find a session by ID", async () => {
    const env = await worker.getEnv();
    const values = {
      id: generateUuid(),
      createdAt: Date.now(),
    };
    await createSession(env.DATABASE, values);

    const session = await findSessionById(env.DATABASE, values.id);

    expect(session).toEqual({
      ...values,
      userId: null,
      userAgent: null,
      ipAddress: null,
      expiresAt: null,
      revokedAt: null,
    });
  });

  it("should return null when a session does not exist", async () => {
    const env = await worker.getEnv();

    await expect(
      findSessionById(env.DATABASE, generateUuid()),
    ).resolves.toBeNull();
  });

  it("should update a session by ID", async () => {
    const env = await worker.getEnv();
    const values = {
      id: generateUuid(),
      userAgent: "Original user agent",
      createdAt: Date.now(),
    };
    await createSession(env.DATABASE, values);

    const updatedSession = await updateSessionById(env.DATABASE, values.id, {
      userAgent: "Updated user agent",
      ipAddress: "127.0.0.1",
      expiresAt: Date.now() + 60_000,
    });

    expect(updatedSession).toMatchObject({
      id: values.id,
      userAgent: "Updated user agent",
      ipAddress: "127.0.0.1",
      createdAt: values.createdAt,
      userId: null,
      revokedAt: null,
    });
    expect(updatedSession.expiresAt).toBeGreaterThan(values.createdAt);
  });

  it("should fail when the session to update does not exist", async () => {
    const env = await worker.getEnv();

    await expect(
      updateSessionById(env.DATABASE, generateUuid(), {}),
    ).rejects.toThrow("Failed to update session");
  });

  it("should delete a session by ID", async () => {
    const env = await worker.getEnv();
    const values = {
      id: generateUuid(),
      createdAt: Date.now(),
    };
    await createSession(env.DATABASE, values);

    await deleteSessionById(env.DATABASE, values.id);

    await expect(
      findSessionById(env.DATABASE, values.id),
    ).resolves.toBeNull();
  });
});
