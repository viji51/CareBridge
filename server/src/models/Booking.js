import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  caregiver: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["pending", "confirmed", "completed", "cancelled"], default: "completed" },
  startDate: { type: Date, required: true },
  hours: { type: Number, default: 1 },
  notes: String
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
