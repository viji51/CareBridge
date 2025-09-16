import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["patient", "caregiver"], default: "patient" },
  isVerified: { type: Boolean, default: false },
  verificationToken: { type: String, default: null }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
