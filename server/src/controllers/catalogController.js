import { Category } from "../models/Category.js";
import { Product } from "../models/Product.js";
import { HttpError, asyncHandler } from "../middleware/errors.js";
import mongoose from "mongoose";

function publicProduct(product) {
  return {
    id: String(product._id),
    name: product.name,
    description: product.description,
    price: product.price,
    image: product.imageUrl,
    category: product.category.name,
    rating: Number(product.rating ?? 4.7).toFixed(1),
    time: `${product.preparationTimeMinutes ?? 20} min`,
    tag: product.tag ?? "",
  };
}

export const listProducts = asyncHandler(async (req, res) => {
  const filter = { isAvailable: true };
  if (req.query.category) {
    const category = await Category.findOne({
      slug: String(req.query.category),
      isActive: true,
    }).select("_id");
    if (!category) {
      return res.json({ products: [] });
    }
    filter.category = category._id;
  }

  const products = await Product.find(filter)
    .populate({ path: "category", match: { isActive: true }, select: "name" })
    .sort({ name: 1 })
    .limit(200)
    .lean();
  return res.json({ products: products.filter((product) => product.category).map(publicProduct) });
});

export const getProduct = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.productId)) {
    throw new HttpError(400, "Invalid product id.");
  }

  const product = await Product.findOne({
    _id: req.params.productId,
    isAvailable: true,
  }).populate({ path: "category", match: { isActive: true }, select: "name" }).lean();
  if (!product?.category) {
    throw new HttpError(404, "Food item not found.");
  }

  return res.json({ product: publicProduct(product) });
});

export const listCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true })
    .sort({ name: 1 })
    .lean();
  return res.json({
    categories: categories.map((category) => ({
      id: String(category._id),
      name: category.name,
      slug: category.slug,
      description: category.description,
      image: category.imageUrl,
    })),
  });
});
