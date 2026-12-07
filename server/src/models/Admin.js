import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
  passwordHash: { type: String, required: true, select: false },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

adminSchema.set("toJSON", {
  transform(document, result) {
    delete result.passwordHash;
    delete result.__v;
    return result;
  },
});

export const Admin = mongoose.models.Admin ?? mongoose.model("Admin", adminSchema);
