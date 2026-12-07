import jwt from "jsonwebtoken";
import { loadConfig } from "../config/env.js";
import { Admin } from "../models/Admin.js";
import { asyncHandler, HttpError } from "./errors.js";

export function requireAuth(req, res, next) {
  const authorization = req.get("authorization") ?? "";
  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    return next(new HttpError(401, "Authentication is required."));
  }

  const { jwtSecret } = loadConfig();
  let payload;
  try {
    payload = jwt.verify(token, jwtSecret, {
      algorithms: ["HS256"],
    });
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return next(new HttpError(401, "The authentication token is invalid or expired."));
    }
    return next(error);
  }

  if (
    typeof payload === "string" ||
    typeof payload.sub !== "string" ||
    !["customer", "admin"].includes(payload.role)
  ) {
    return next(new HttpError(401, "The authentication token is invalid."));
  }
  req.auth = { subject: payload.sub, role: payload.role };
  return next();
}

export function requireRole(role) {
  return asyncHandler(async (req, res, next) => {
    if (req.auth?.role !== role) {
      throw new HttpError(403, "You are not authorized to access this resource.");
    }

    if (role === "admin") {
      const activeAdmin = await Admin.exists({ _id: req.auth.subject, isActive: true });
      if (!activeAdmin) {
        throw new HttpError(401, "This administrator account is inactive.");
      }
    }

    next();
  });
}
