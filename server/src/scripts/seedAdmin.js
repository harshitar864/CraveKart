import "../config/loadEnv.js";
import mongoose from "mongoose";
import { connectToDatabase } from "../config/db.js";
import { loadConfig } from "../config/env.js";
import { Admin } from "../models/Admin.js";
import { hashPassword } from "../utils/password.js";

async function seedAdmin() {
  const config = loadConfig();
  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!name || name.length < 2 || name.length > 80) {
    throw new Error("ADMIN_NAME must contain 2 to 80 characters.");
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("ADMIN_EMAIL must be a valid email address.");
  }
  if (!password || password.length < 12 || Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("ADMIN_PASSWORD must be at least 12 characters and at most 72 UTF-8 bytes.");
  }

  await connectToDatabase(config.mongoUri);
  const existingAdmin = await Admin.findOne({ email });
  if (existingAdmin) {
    console.info("An administrator with this email already exists; no changes were made.");
    return;
  }

  await Admin.create({
    name,
    email,
    passwordHash: await hashPassword(password),
  });
  console.info(`Administrator ${email} created.`);
}

seedAdmin()
  .catch((error) => {
    console.error("Could not seed the administrator account.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
