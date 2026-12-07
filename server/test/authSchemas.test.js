import assert from "node:assert/strict";
import test from "node:test";
import {
  customerSignupSchema,
  loginSchema,
} from "../src/validators/authSchemas.js";
import { hashPassword, verifyPassword } from "../src/utils/password.js";

test("signup validates and normalizes customer identity fields", () => {
  const result = customerSignupSchema.safeParse({
    name: "  Harshita  ",
    email: "  CUSTOMER@EXAMPLE.COM ",
    phone: "+91 98765 43210",
    password: "a-secure-password",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.name, "Harshita");
  assert.equal(result.data.email, "customer@example.com");
});

test("signup rejects short passwords, invalid phones, and extra fields", () => {
  const result = customerSignupSchema.safeParse({
    name: "Customer",
    email: "customer@example.com",
    phone: "12",
    password: "too-short",
    role: "admin",
  });

  assert.equal(result.success, false);
});

test("login rejects invalid email addresses", () => {
  const result = loginSchema.safeParse({ email: "not-an-email", password: "a-secure-password" });
  assert.equal(result.success, false);
});

test("signup rejects passwords beyond bcrypt's 72-byte input limit", () => {
  const result = customerSignupSchema.safeParse({
    name: "Customer",
    email: "customer@example.com",
    phone: "+1 555 555 5555",
    password: "x".repeat(73),
  });

  assert.equal(result.success, false);
});

test("passwords are stored as verifiable hashes, not plaintext", async () => {
  const password = "a-secure-password";
  const passwordHash = await hashPassword(password);

  assert.notEqual(passwordHash, password);
  assert.equal(await verifyPassword(password, passwordHash), true);
  assert.equal(await verifyPassword("a-different-password", passwordHash), false);
});
