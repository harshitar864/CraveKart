import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  amount: { type: Number, required: true, min: 0 },
  method: { type: String, enum: ["cash_on_delivery", "manual"], required: true },
  status: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending", index: true },
}, { timestamps: true });

export const Payment = mongoose.models.Payment ?? mongoose.model("Payment", paymentSchema);
