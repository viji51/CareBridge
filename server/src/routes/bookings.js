import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import Booking from "../models/Booking.js";

const router = Router();

router.post("/", requireAuth, async (req, res) => {
  const { caregiverId, startDate, hours, notes } = req.body;
  if (!caregiverId || !startDate) return res.status(400).json({ message: "Missing fields" });
  const booking = await Booking.create({
    patient: req.user.id,
    caregiver: caregiverId,
    startDate,
    hours: hours || 1,
    notes
  });
  res.json(booking);
});

router.get("/mine", requireAuth, async (req, res) => {
  const asPatient = await Booking.find({ patient: req.user.id }).populate("caregiver", "name");
  const asCaregiver = await Booking.find({ caregiver: req.user.id }).populate("patient", "name");
  res.json({ asPatient, asCaregiver });
});

export default router;
