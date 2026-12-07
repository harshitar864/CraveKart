import { Router } from "express";
import { listCategories, getProduct, listProducts } from "../controllers/catalogController.js";

export const productRouter = Router();
export const categoryRouter = Router();

productRouter.get("/", listProducts);
productRouter.get("/:productId", getProduct);
categoryRouter.get("/", listCategories);
