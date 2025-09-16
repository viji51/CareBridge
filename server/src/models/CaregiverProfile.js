import mongoose from "mongoose";

const caregiverProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  title: { type: String, default: "" },
  bio: { type: String, default: "" },
  skills: [{ type: String }],
  services: [{ type: String }],
  hourlyRate: { type: Number, default: 0 },
  experienceYears: { type: Number, default: 0 },
  city: String,
  state: String,
  pincode: String,
  photoUrl: String,
  ratingAvg: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 }
}, { timestamps: true });

caregiverProfileSchema.index({ city: 1, state: 1, skills: 1, hourlyRate: 1 });

export default mongoose.model("CaregiverProfile", caregiverProfileSchema);
