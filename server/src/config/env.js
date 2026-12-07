export function loadConfig() {
  const mongoUri = process.env.MONGODB_URI;
  const jwtSecret = process.env.JWT_SECRET;
  const jwtExpiresIn = process.env.JWT_EXPIRES_IN ?? "2h";
  const port = Number(process.env.PORT ?? 4000);
  const trustProxy = process.env.TRUST_PROXY ?? "0";

  if (!mongoUri) {
    throw new Error("MONGODB_URI is required. Create server/.env from server/.env.example and set your MongoDB Atlas URI.");
  }
  if (!jwtSecret || jwtSecret.length < 32) {
    throw new Error("JWT_SECRET must be set to at least 32 characters.");
  }
  if (!/^\d+[smhd]$/.test(jwtExpiresIn)) {
    throw new Error("JWT_EXPIRES_IN must be a duration such as 30m, 2h, or 1d.");
  }
  if (!["0", "1"].includes(trustProxy)) {
    throw new Error("TRUST_PROXY must be 0 or 1.");
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid TCP port.");
  }

  const clientOrigins = (process.env.CLIENT_ORIGINS ?? "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    mongoUri,
    jwtSecret,
    jwtExpiresIn,
    port,
    clientOrigins,
    trustProxy: trustProxy === "1",
  };
}
