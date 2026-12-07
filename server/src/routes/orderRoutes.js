import { Router } from "express";
import {
  createOrder,
  getMyOrder,
  listMyOrders,
} from "../controllers/orderController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { createOrderSchema } from "../validators/orderSchemas.js";

const orderRouter = Router();
orderRouter.use(requireAuth, requireRole("customer"));
orderRouter.get("/mine", listMyOrders);
orderRouter.post("/", validateBody(createOrderSchema), createOrder);
orderRouter.get("/:orderId", getMyOrder);

export default orderRouter;
