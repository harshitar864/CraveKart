import cors from "cors";
import express from "express";
import helmet from "helmet";
import adminAuthRouter from "./routes/adminAuthRoutes.js";
import authRouter from "./routes/authRoutes.js";
import { errorHandler, HttpError, notFoundHandler } from "./middleware/errors.js";
import { categoryRouter, productRouter } from "./routes/catalogRoutes.js";
import orderRouter from "./routes/orderRoutes.js";

export function createApp(config) {
  const app = express();
  app.disable("x-powered-by");
  if (config.trustProxy) {
    app.set("trust proxy", 1);
  }
  app.use(helmet());
  app.use(cors({
    origin(origin, callback) {
      if (!origin || config.clientOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new HttpError(403, "This origin is not allowed."));
    },
    optionsSuccessStatus: 204,
  }));
  app.use(express.json({ limit: "100kb" }));

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });
  app.use("/api/auth", authRouter);
  app.use("/api/admin/auth", adminAuthRouter);
  app.use("/api/products", productRouter);
  app.use("/api/categories", categoryRouter);
  app.use("/api/orders", orderRouter);
  app.use("/api", notFoundHandler);
  app.use(errorHandler);

  return app;
}
