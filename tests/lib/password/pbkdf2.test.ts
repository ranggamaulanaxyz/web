import { pbkdf2Sync } from "node:crypto";
import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "~/lib/password/pbkdf2";

const salt = Uint8Array.from({ length: 16 }, (_, index) => index);

describe("hashPassword", () => {
  it("produces the expected PBKDF2-SHA256 hash for a supplied salt", async () => {
    const password = "pássword 🔐";
    const expectedHash = pbkdf2Sync(password, salt, 100_000, 32, "sha256").toString("hex");

    await expect(hashPassword(password, salt)).resolves.toBe(
      `${Buffer.from(salt).toString("hex")}:${expectedHash}`,
    );
  });

  it("generates a fresh 16-byte salt when none is supplied", async () => {
    const first = await hashPassword("same password");
    const second = await hashPassword("same password");

    expect(first).toMatch(/^[0-9a-f]{32}:[0-9a-f]{64}$/);
    expect(second).toMatch(/^[0-9a-f]{32}:[0-9a-f]{64}$/);
    expect(first.split(":")[0]).not.toBe(second.split(":")[0]);
  });
});

describe("verifyPassword", () => {
  it("accepts the correct password with hexadecimal salt bytes", async () => {
    const hash = await hashPassword("correct password", salt);

    await expect(verifyPassword("correct password", hash)).resolves.toBe(true);
  });

  it("rejects an incorrect password", async () => {
    const hash = await hashPassword("correct password", salt);

    await expect(verifyPassword("wrong password", hash)).resolves.toBe(false);
  });

  it("rejects an empty salt", async () => {
    await expect(verifyPassword("password", ":abc")).rejects.toThrow("Invalid salt format");
  });
});
