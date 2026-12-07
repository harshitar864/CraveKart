import mongoose from "mongoose";
import { HttpError, asyncHandler } from "../middleware/errors.js";
import { Order } from "../models/Order.js";
import { Payment } from "../models/Payment.js";
import { Product } from "../models/Product.js";

function publicOrder(order, payment) {
  return {
    id: String(order._id),
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    items: order.items.map((item) => ({
      productId: String(item.product),
      name: item.name,
      price: item.unitPrice,
      quantity: item.quantity,
    })),
    deliveryAddress: order.deliveryAddress,
    subtotal: order.subtotal,
    deliveryFee: order.deliveryFee,
    total: order.total,
    status: order.status,
    payment: payment ? { method: payment.method, status: payment.status } : null,
    createdAt: order.createdAt,
  };
}

export const createOrder = asyncHandler(async (req, res) => {
  const quantities = new Map();
  for (const item of req.body.items) {
    quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
  }
  if ([...quantities.values()].some((quantity) => quantity > 99)) {
    throw new HttpError(400, "An item quantity cannot exceed 99.");
  }

  const productIds = [...quantities.keys()];
  const products = await Product.find({
    _id: { $in: productIds },
    isAvailable: true,
  }).populate({ path: "category", match: { isActive: true }, select: "_id" });
  if (products.length !== productIds.length || products.some((product) => !product.category)) {
    throw new HttpError(400, "One or more selected food items are unavailable.");
  }

  const productsById = new Map(products.map((product) => [String(product._id), product]));
  const items = productIds.map((productId) => {
    const product = productsById.get(productId);
    return {
      product: product._id,
      name: product.name,
      unitPrice: product.price,
      quantity: quantities.get(productId),
    };
  });
  const subtotal = Math.round(items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0) * 100) / 100;
  const deliveryFee = subtotal >= 499 ? 0 : 39;
  const total = Math.round((subtotal + deliveryFee) * 100) / 100;
  const session = await mongoose.startSession();
  let order;
  let payment;

  try {
    await session.withTransaction(async () => {
      [order] = await Order.create([{
        user: req.auth.subject,
        customerName: req.body.customerName,
        customerPhone: req.body.customerPhone,
        items,
        deliveryAddress: req.body.deliveryAddress,
        subtotal,
        deliveryFee,
        total,
        status: "pending",
      }], { session });
      [payment] = await Payment.create([{
        order: order._id,
        user: req.auth.subject,
        amount: total,
        method: req.body.paymentMethod,
        status: "pending",
      }], { session });
    });
  } finally {
    await session.endSession();
  }

  return res.status(201).json({ order: publicOrder(order, payment) });
});

export const listMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.auth.subject })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();
  const payments = await Payment.find({ order: { $in: orders.map((order) => order._id) } }).lean();
  const paymentByOrder = new Map(payments.map((payment) => [String(payment.order), payment]));

  return res.json({
    orders: orders.map((order) => publicOrder(order, paymentByOrder.get(String(order._id)))),
  });
});

export const getMyOrder = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.orderId)) {
    throw new HttpError(400, "Invalid order id.");
  }

  const order = await Order.findOne({
    _id: req.params.orderId,
    user: req.auth.subject,
  }).lean();
  if (!order) {
    throw new HttpError(404, "Order not found.");
  }

  const payment = await Payment.findOne({ order: order._id }).lean();
  return res.json({ order: publicOrder(order, payment) });
});
