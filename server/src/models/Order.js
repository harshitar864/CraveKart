import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  unitPrice: { type: Number, required: true, min: 0 },
  quantity: { type: Number, required: true, min: 1, max: 99 },
}, { _id: false });

const deliveryAddressSchema = new mongoose.Schema({
  line1: { type: String, required: true, trim: true, maxlength: 200 },
  line2: { type: String, trim: true, maxlength: 200, default: "" },
  city: { type: String, required: true, trim: true, maxlength: 80 },
  state: { type: String, required: true, trim: true, maxlength: 80 },
  postalCode: { type: String, required: true, trim: true, maxlength: 12 },
}, { _id: false });

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  customerName: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  customerPhone: { type: String, required: true, trim: true, maxlength: 20 },
  items: { type: [orderItemSchema], required: true, validate: [(items) => items.length > 0, "An order must contain at least one item."] },
  deliveryAddress: { type: deliveryAddressSchema, required: true },
  subtotal: { type: Number, required: true, min: 0 },
  deliveryFee: { type: Number, required: true, min: 0 },
  total: { type: Number, required: true, min: 0 },
  status: {
    type: String,
    enum: ["pending", "accepted", "preparing", "out_for_delivery", "delivered", "cancelled"],
    default: "pending",
    index: true,
  },
}, { timestamps: true });

export const Order = mongoose.models.Order ?? mongoose.model("Order", orderSchema);
