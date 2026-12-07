import mongoose from "mongoose";

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true, trim: true, minlength: 3, maxlength: 30 },
  discountType: { type: String, enum: ["percentage", "fixed"], required: true },
  discountValue: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator(value) {
        return this.discountType !== "percentage" || value <= 100;
      },
      message: "Percentage discounts cannot exceed 100.",
    },
  },
  minimumSubtotal: { type: Number, default: 0, min: 0 },
  maximumDiscount: { type: Number, min: 0 },
  usageLimit: { type: Number, min: 1 },
  usedCount: { type: Number, default: 0, min: 0 },
  startsAt: { type: Date },
  expiresAt: { type: Date },
  isActive: { type: Boolean, default: true, index: true },
}, { timestamps: true });

export const Coupon = mongoose.models.Coupon ?? mongoose.model("Coupon", couponSchema);
