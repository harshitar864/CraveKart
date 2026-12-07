import jwt from "jsonwebtoken";
import { loadConfig } from "../config/env.js";
import { Admin } from "../models/Admin.js";
import { User } from "../models/User.js";
import { HttpError, asyncHandler } from "../middleware/errors.js";
import { hashPassword, verifyPassword } from "../utils/password.js";

function createToken(accountId, role) {
  const config = loadConfig();
  return jwt.sign({ role }, config.jwtSecret, {
    algorithm: "HS256",
    subject: String(accountId),
    expiresIn: config.jwtExpiresIn,
  });
}

function sendAuthResponse(res, account, role, statusCode = 200) {
  const user = {
    id: String(account._id),
    name: account.name,
    email: account.email,
    ...(role === "customer" ? { phone: account.phone } : {}),
    role,
  };
  return res.status(statusCode).json({
    tokenType: "Bearer",
    token: createToken(account._id, role),
    user,
  });
}

export const customerSignup = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;
  const user = await User.create({
    name,
    email,
    phone,
    passwordHash: await hashPassword(password),
  });
  return sendAuthResponse(res, user, "customer", 201);
});

export const customerLogin = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select("+passwordHash");
  if (!user || !(await verifyPassword(req.body.password, user.passwordHash))) {
    throw new HttpError(401, "Invalid email or password.");
  }
  return sendAuthResponse(res, user, "customer");
});

export const adminLogin = asyncHandler(async (req, res) => {
  const admin = await Admin.findOne({ email: req.body.email }).select("+passwordHash");
  if (
    !admin ||
    !admin.isActive ||
    !(await verifyPassword(req.body.password, admin.passwordHash))
  ) {
    throw new HttpError(401, "Invalid email or password.");
  }
  return sendAuthResponse(res, admin, "admin");
});

export const currentAccount = asyncHandler(async (req, res) => {
  const Account = req.auth.role === "admin" ? Admin : User;
  const account = await Account.findById(req.auth.subject);
  if (!account) {
    throw new HttpError(404, "Account not found.");
  }

  const { _id, name, email, phone, isActive } = account;
  return res.json({
    user: {
      id: String(_id),
      name,
      email,
      ...(req.auth.role === "customer" ? { phone } : { isActive }),
      role: req.auth.role,
    },
  });
});
