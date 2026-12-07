import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 1000 },
  price: { type: Number, required: true, min: 0 },
  imageUrl: {
    type: String,
    required: true,
    trim: true,
    match: /^https?:\/\/.+/i,
  },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true, index: true },
  isAvailable: { type: Boolean, default: true, index: true },
  tags: { type: [String], default: [] },
  tag: { type: String, trim: true, maxlength: 40, default: "" },
  rating: { type: Number, min: 0, max: 5, default: 4.7 },
  preparationTimeMinutes: { type: Number, min: 1, max: 240, default: 20 },
}, { timestamps: true });

productSchema.index({ category: 1, name: 1 }, { unique: true });

export const Product = mongoose.models.Product ?? mongoose.model("Product", productSchema);
