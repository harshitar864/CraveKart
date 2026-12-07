import "./config/loadEnv.js";
import { createApp } from "./app.js";
import { connectToDatabase } from "./config/db.js";
import { loadConfig } from "./config/env.js";

async function startServer() {
  const config = loadConfig();
  await connectToDatabase(config.mongoUri);
  const app = createApp(config);
  app.listen(config.port, () => {
    console.info(`CraveKart API listening on port ${config.port}.`);
  });
}

startServer().catch((error) => {
  console.error("Could not start the CraveKart API.", error);
  process.exitCode = 1;
});
