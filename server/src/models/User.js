import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
  phone: { type: String, required: true, trim: true, maxlength: 20 },
  passwordHash: { type: String, required: true, select: false },
}, { timestamps: true });

userSchema.set("toJSON", {
  transform(document, result) {
    delete result.passwordHash;
    delete result.__v;
    return result;
  },
});

export const User = mongoose.models.User ?? mongoose.model("User", userSchema);
