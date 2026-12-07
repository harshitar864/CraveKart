import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  adminLogin,
  currentAccount,
} from "../controllers/authController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { loginSchema } from "../validators/authSchemas.js";

const adminAuthRouter = Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many admin login attempts. Try again later." },
});

adminAuthRouter.post("/login", loginLimiter, validateBody(loginSchema), adminLogin);
adminAuthRouter.get("/me", requireAuth, requireRole("admin"), currentAccount);

export default adminAuthRouter;
