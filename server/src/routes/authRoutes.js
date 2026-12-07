import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  customerLogin,
  customerSignup,
  currentAccount,
} from "../controllers/authController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { customerSignupSchema, loginSchema } from "../validators/authSchemas.js";

const authRouter = Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many authentication attempts. Try again later." },
});

authRouter.post("/signup", loginLimiter, validateBody(customerSignupSchema), customerSignup);
authRouter.post("/login", loginLimiter, validateBody(loginSchema), customerLogin);
authRouter.get("/me", requireAuth, requireRole("customer"), currentAccount);

export default authRouter;
